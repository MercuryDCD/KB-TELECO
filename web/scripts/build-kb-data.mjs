import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import matter from "gray-matter";
import MiniSearch from "minisearch";
import { buildAreaMetaMap, loadKbConfig } from "./lib/config.mjs";
import { buildGraphAndBacklinks } from "./lib/graph.mjs";
import { parseMapBlocks, topologicalOrderByArea } from "./lib/maps.mjs";
import { renderMarkdown } from "./lib/markdown.mjs";
import {
  capitalizeFirst,
  extractH1Title,
  extractPlainText,
  extractSummary,
  foldDiacritics,
  formatPeriodLabelForLanguage,
  formatSlugTitle,
  normalizeConceptAreas,
  normalizeWikilinkTarget,
  parseMapPeriod,
  parseSubjectMeta,
  toPosix,
  walkFiles,
} from "./lib/utils.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = path.resolve(__dirname, "..");
const DEFAULT_VAULT_ROOT = path.resolve(WEB_ROOT, "..");

export { normalizeWikilinkTarget, topologicalOrderByArea };

export const MINISEARCH_OPTIONS = {
  fields: ["title", "aliases", "toc", "summary", "plainText", "areas"],
  storeFields: ["kind", "slug"],
  processTerm: (term) => foldDiacritics(term.toLowerCase()),
};

export async function buildKbData({
  vaultRoot = DEFAULT_VAULT_ROOT,
  outDataDir = path.join(WEB_ROOT, "public", "data"),
  outAssetsDir = path.join(WEB_ROOT, "public", "assets"),
} = {}) {
  const config = await loadKbConfig(vaultRoot);
  const areaMeta = buildAreaMetaMap(config);
  const lang = config.site.defaultLanguage;

  const conceptsDir = path.join(vaultRoot, "concepts");
  const mapsDir = path.join(vaultRoot, "maps");
  const assetsDir = path.join(vaultRoot, "assets");

  const conceptFiles = await walkFiles(conceptsDir, (_f, name) => name.endsWith(".md"));
  const mapFiles = await walkFiles(
    mapsDir,
    (full, name) =>
      name.endsWith(".md") && path.resolve(full) !== path.resolve(path.join(mapsDir, "kb-index.md"))
  );
  const assetFiles = await walkFiles(assetsDir, (_f, name) => name !== ".gitkeep");

  await fs.rm(outAssetsDir, { recursive: true, force: true });
  await fs.mkdir(outAssetsDir, { recursive: true });
  const assetNames = new Set();
  for (const assetPath of assetFiles) {
    const fileName = path.basename(assetPath);
    assetNames.add(fileName);
    await fs.copyFile(assetPath, path.join(outAssetsDir, fileName));
  }

  const conceptParsed = [];
  const mapParsed = [];
  const knownSlugs = new Map();

  for (const file of conceptFiles) {
    const slug = path.basename(file, ".md");
    if (knownSlugs.has(slug)) {
      throw new Error(`Duplicate concept slug "${slug}" detected at ${file}`);
    }
    const raw = await fs.readFile(file, "utf-8");
    const { data, content } = matter(raw);
    const title = capitalizeFirst(extractH1Title(content) || formatSlugTitle(slug));
    conceptParsed.push({ file, slug, data, content, title });
    knownSlugs.set(slug, { kind: "concept", file, title });
  }

  for (const file of mapFiles) {
    const slug = path.basename(file, ".md");
    if (knownSlugs.has(slug)) {
      throw new Error(`Duplicate map slug "${slug}" detected at ${file}`);
    }
    const raw = await fs.readFile(file, "utf-8");
    const { data, content } = matter(raw);
    const title = capitalizeFirst(
      extractH1Title(content) || String(data.subject || formatSlugTitle(slug))
    );
    mapParsed.push({ file, slug, data, content, title });
    knownSlugs.set(slug, { kind: "map", file, title });
  }

  const concepts = {};
  const conceptPayloads = {};
  const conceptPlainTexts = {};

  for (const { slug, data, content, title: preTitle } of conceptParsed) {
    const rendered = await renderMarkdown(content, { knownSlugs, assetNames });
    const prerequisites = Array.isArray(data.prerequisites)
      ? data.prerequisites
          .map((p) => normalizeWikilinkTarget(p).slug)
          .filter((s) => s && knownSlugs.get(s)?.kind === "concept")
      : [];
    const { primaryArea, areas } = normalizeConceptAreas(data, config.taxonomy.defaultArea);
    const title = capitalizeFirst(rendered.titleFromH1 || preTitle);
    const updated = data.updated ? String(data.updated).slice(0, 10) : "";

    concepts[slug] = {
      slug,
      title,
      area: primaryArea,
      subarea: String(data.subarea || "").trim(),
      areas,
      status: data.status === "consolidated" ? "consolidated" : "seed",
      sources: Array.isArray(data.sources) ? data.sources.map(String) : [],
      aliases: Array.isArray(data.aliases) ? data.aliases.map(String) : [],
      prerequisites,
      updated,
      summary: extractSummary(content, config.concepts.summaryHeading),
      toc: rendered.toc,
      outgoingLinks: rendered.outgoingLinks.filter((s) => s !== slug),
      backlinks: [],
    };
    conceptPayloads[slug] = {
      slug,
      lang,
      html: rendered.html,
      updated,
    };
    conceptPlainTexts[slug] = extractPlainText(content);
  }

  const maps = {};
  const mapPayloads = {};
  const mapSortMeta = new Map();

  for (const { file, slug, data, content, title: preTitle } of mapParsed) {
    const rel = toPosix(path.relative(mapsDir, file));
    const rendered = await renderMarkdown(content, { knownSlugs, assetNames });
    const { blocks, orderedSlugs } = parseMapBlocks(content, concepts);
    const period = parseMapPeriod(rel, config);
    const periodLabel = formatPeriodLabelForLanguage(period, lang);

    const subject = capitalizeFirst(String(data.subject || rendered.titleFromH1 || preTitle));
    const { shortTitle, subtitle } = parseSubjectMeta(
      subject,
      data,
      config.maps.shortTitleTransforms
    );
    const updated = data.updated ? String(data.updated).slice(0, 10) : "";

    maps[slug] = {
      slug,
      title: capitalizeFirst(rendered.titleFromH1 || String(data.subject || preTitle)),
      subject,
      shortTitle,
      subtitle,
      semester: periodLabel,
      period: {
        year: period.year,
        term: period.term,
        periodKey: period.periodKey,
      },
      category: period.category === "period" ? "period" : "thematic",
      sourceLabel: data.source ? normalizeWikilinkTarget(data.source).slug : null,
      status: String(data.status || "in-progress"),
      updated,
      summary: extractSummary(content, config.concepts.summaryHeading),
      blocks,
      orderedSlugs,
    };
    mapPayloads[slug] = {
      slug,
      lang,
      html: rendered.html,
      updated,
    };
    mapSortMeta.set(slug, {
      category: period.category,
      sortKey: period.sortKey,
      title: maps[slug].title,
    });
  }

  const mapOrder = Object.values(maps)
    .sort((a, b) => {
      const ma = mapSortMeta.get(a.slug);
      const mb = mapSortMeta.get(b.slug);
      if (ma.category !== mb.category) return ma.category === "period" ? -1 : 1;
      return ma.sortKey.localeCompare(mb.sortKey) || ma.title.localeCompare(mb.title);
    })
    .map((m) => m.slug);

  const graph = buildGraphAndBacklinks(concepts, maps, mapOrder);
  const areas = topologicalOrderByArea(concepts, areaMeta);

  const manifest = {
    generatedAt: new Date().toISOString(),
    meta: {
      id: config.site.id,
      title: config.site.title,
      brandName: config.site.brandName,
      kicker: config.site.kicker,
      lead: config.site.lead,
      metaDescription: config.site.metaDescription,
      storagePrefix: config.site.storagePrefix,
      defaultLanguage: config.site.defaultLanguage,
      languages: config.site.languages,
      langDotColors: config.code.langDotColors,
    },
    concepts,
    maps,
    mapOrder,
    areas,
    graph,
  };

  // Build serialized MiniSearch index (lazy-loaded on CommandPalette open)
  const miniSearch = new MiniSearch(MINISEARCH_OPTIONS);
  const areaLabelById = new Map(areas.map((a) => [a.area, a.label]));
  const searchDocs = [];

  for (const slug of mapOrder) {
    const m = maps[slug];
    searchDocs.push({
      id: `map:${slug}`,
      kind: "map",
      slug,
      title: `${m.shortTitle || m.subject} ${m.subject}`,
      aliases: m.subtitle || "",
      toc: m.blocks.map((b) => b.title).join(" "),
      summary: m.summary || "",
      plainText: m.semester || "",
      areas: "",
    });
  }

  for (const c of Object.values(concepts)) {
    const areaTokens = (c.areas || [c.area])
      .map((id) => `${id} ${areaLabelById.get(id) || ""}`)
      .join(" ");
    searchDocs.push({
      id: `concept:${c.slug}`,
      kind: "concept",
      slug: c.slug,
      title: c.title,
      aliases: c.aliases.join(" "),
      toc: c.toc.map((h) => h.text).join(" "),
      summary: c.summary || "",
      plainText: conceptPlainTexts[c.slug] || "",
      areas: `${areaTokens} ${c.subarea || ""}`,
    });
  }
  miniSearch.addAll(searchDocs);

  // Write split output cleanly
  const notesOutDir = path.join(outDataDir, "notes");
  const mapsOutDir = path.join(outDataDir, "maps");
  await fs.rm(outDataDir, { recursive: true, force: true });
  await fs.mkdir(notesOutDir, { recursive: true });
  await fs.mkdir(mapsOutDir, { recursive: true });

  await fs.writeFile(path.join(outDataDir, "manifest.json"), JSON.stringify(manifest), "utf-8");
  await fs.writeFile(
    path.join(outDataDir, "search-index.json"),
    JSON.stringify(miniSearch.toJSON()),
    "utf-8"
  );

  await Promise.all([
    ...Object.entries(conceptPayloads).map(([slug, payload]) =>
      fs.writeFile(path.join(notesOutDir, `${slug}.json`), JSON.stringify(payload), "utf-8")
    ),
    ...Object.entries(mapPayloads).map(([slug, payload]) =>
      fs.writeFile(path.join(mapsOutDir, `${slug}.json`), JSON.stringify(payload), "utf-8")
    ),
  ]);

  return {
    manifest,
    conceptPayloads,
    mapPayloads,
    searchIndexJson: miniSearch.toJSON(),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { manifest } = await buildKbData();
  console.log(
    `Generated public/data: ${Object.keys(manifest.concepts).length} concepts, ${Object.keys(manifest.maps).length} maps, ${manifest.graph.edges.length} edges.`
  );
}
