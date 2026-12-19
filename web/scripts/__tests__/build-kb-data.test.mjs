import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import MiniSearch from "minisearch";
import { describe, expect, it } from "vitest";
import {
  buildKbData,
  MINISEARCH_OPTIONS,
  normalizeWikilinkTarget,
} from "../build-kb-data.mjs";
import { extractSummary, foldDiacritics } from "../lib/utils.mjs";
import {
  computeAreaAnchors,
  computeNodeTargetAnchor,
  sharesAnyArea,
} from "../../src/components/graph/graphLayout";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FIXTURE_VAULT = path.join(__dirname, "fixtures");

describe("normalizeWikilinkTarget", () => {
  it("parses alias, hash, and extension cleanly", () => {
    expect(normalizeWikilinkTarget("[[vector-spaces#Closure|Closure]]")).toEqual({
      slug: "vector-spaces",
      target: "vector-spaces",
      hash: "Closure",
      alias: "Closure",
    });
  });
});

describe("extractSummary regex robustness", () => {
  it("captures summary even when the target heading is last in file and contains uppercase Z", () => {
    const md =
      "## Canonical Formalism\nBody.\n\n## Intuition & Invariant\n\nZero-based Z-transform keeps systems bounded.\n";
    expect(extractSummary(md, "Intuition & Invariant")).toBe(
      "Zero-based Z-transform keeps systems bounded."
    );
  });
});

describe("buildKbData against synthetic fixture vault", () => {
  it("reads kb.config.yaml, emits split manifest/notes/maps/search-index, and handles 1-level & 2-level periods", async () => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "kb-fixture-test-"));
    const outDataDir = path.join(tmpDir, "data");
    const outAssetsDir = path.join(tmpDir, "assets");

    const { manifest, conceptPayloads, mapPayloads } = await buildKbData({
      vaultRoot: FIXTURE_VAULT,
      outDataDir,
      outAssetsDir,
    });

    // Site metadata hydrated from kb.config.yaml
    expect(manifest.meta.id).toBe("kb-fixture");
    expect(manifest.meta.title).toBe("Fixture Engineering KB");
    expect(manifest.meta.storagePrefix).toBe("kb-fixture:");
    expect(manifest.meta.defaultLanguage).toBe("en");
    expect(manifest.meta.languages).toEqual(["en", "es"]);

    // Concepts in manifest omit html & plainText
    expect(Object.keys(manifest.concepts)).toHaveLength(3);
    for (const c of Object.values(manifest.concepts)) {
      expect("html" in c).toBe(false);
      expect("plainText" in c).toBe(false);
      expect(c.title[0]).toBe(c.title[0].toUpperCase());
      expect(c.areas[0]).toBe(c.area);
    }

    // Regression test for \Z regex fix in feedback-control (summary at EOF containing uppercase Z)
    expect(manifest.concepts["feedback-control"].summary).toContain("Z-transform");

    // 1-level (semester-1), 2-level (year-1/semester-2), and thematic maps
    expect(manifest.mapOrder).toEqual(["map-calc-1", "map-signals-2", "map-linear-moc"]);
    const calcMap = manifest.maps["map-calc-1"];
    expect(calcMap.category).toBe("period");
    expect(calcMap.period).toEqual({ year: null, term: 1, periodKey: "T01" });
    expect(calcMap.shortTitle).toBe("Calculus & Linear Algebra");
    expect(calcMap.subtitle).toBe("Foundations");

    const sigMap = manifest.maps["map-signals-2"];
    expect(sigMap.category).toBe("period");
    expect(sigMap.period).toEqual({ year: 1, term: 2, periodKey: "Y01-T02" });
    expect(sigMap.semester).toBe("Year 1 · Semester 2");

    const mocMap = manifest.maps["map-linear-moc"];
    expect(mocMap.category).toBe("thematic");
    expect(mocMap.period).toEqual({ year: null, term: null, periodKey: null });

    // Topological order & secondary bridge area
    const foundations = manifest.areas.find((a) => a.area === "foundations");
    expect(foundations?.orderedSlugs).toEqual(["vector-spaces", "linear-operators"]);
    const systems = manifest.areas.find((a) => a.area === "systems");
    expect(systems?.orderedSlugs).toEqual(["feedback-control"]);
    expect(systems?.secondarySlugs).toContain("linear-operators");

    // Graph bridge anchors
    const linOpNode = manifest.graph.nodes.find((n) => n.slug === "linear-operators");
    expect(linOpNode?.areas).toEqual(["foundations", "systems"]);
    const anchors = computeAreaAnchors(manifest.areas, manifest.graph.nodes, false);
    expect(computeNodeTargetAnchor(linOpNode, anchors)).not.toEqual(anchors.get("foundations"));
    expect(sharesAnyArea(linOpNode, { area: "systems", areas: ["systems"] })).toBe(true);

    // Split payload files exist on disk with rendered KaTeX, callouts, Mermaid, assets, and formatted code
    const rawManifestDisk = JSON.parse(
      await fs.readFile(path.join(outDataDir, "manifest.json"), "utf-8")
    );
    expect(rawManifestDisk.meta.id).toBe("kb-fixture");

    const vsDisk = JSON.parse(
      await fs.readFile(path.join(outDataDir, "notes", "vector-spaces.json"), "utf-8")
    );
    expect(vsDisk.html).toContain('class="katex"');
    expect(vsDisk.html).toContain('class="callout callout-warning"');
    expect(vsDisk.html).toContain("./assets/sample-diagram.svg");
    expect(vsDisk.html).not.toContain("[[");

    expect(conceptPayloads["linear-operators"].html).toContain('class="mermaid-host"');
    expect(conceptPayloads["linear-operators"].html).toContain('data-lang="python"');
    expect(conceptPayloads["feedback-control"].html).toContain('data-lang="prolog"');
    expect(mapPayloads["map-calc-1"].html).toContain('class="wikilink"');

    const copiedAssets = await fs.readdir(outAssetsDir);
    expect(copiedAssets).toContain("sample-diagram.svg");

    // MiniSearch index supports EN/ES diacritic folding, non-adjacent tokens, and fuzzy typos
    const rawIndex = await fs.readFile(path.join(outDataDir, "search-index.json"), "utf-8");
    const loadedIndex = MiniSearch.loadJSON(rawIndex, MINISEARCH_OPTIONS);

    const accentHits = loadedIndex.search("algebra basica", {
      prefix: true,
      fuzzy: 0.2,
      combineWith: "AND",
    });
    expect(accentHits.map((h) => h.slug)).toContain("vector-spaces");

    const multiTermHits = loadedIndex.search("closed loop stability", {
      prefix: true,
      fuzzy: 0.2,
      combineWith: "AND",
    });
    expect(multiTermHits.length).toBeGreaterThan(0);

    const typoHits = loadedIndex.search("operadores linealez", {
      prefix: true,
      fuzzy: 0.25,
      combineWith: "AND",
    });
    expect(typoHits.map((h) => h.slug)).toContain("linear-operators");
    expect(foldDiacritics("Árboles de decisión")).toBe("Arboles de decision");

    await fs.rm(tmpDir, { recursive: true, force: true });
  }, 30000);
});
