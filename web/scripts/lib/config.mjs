import fs from "node:fs/promises";
import path from "node:path";
import { load as parseYaml } from "js-yaml";

export const DEFAULT_KB_CONFIG = {
  site: {
    id: "kb",
    title: "Knowledge Base",
    brandName: "Knowledge Base",
    kicker: "",
    lead: "",
    metaDescription: "Interactive Knowledge Base",
    storagePrefix: "kb:",
    defaultLanguage: "en",
    languages: ["en"],
  },
  taxonomy: {
    defaultArea: "general",
    areas: [],
  },
  concepts: {
    summaryHeading: "Intuition & Invariant",
    requiredSections: [],
  },
  maps: {
    periodPatterns: [
      { regex: "^year-(\\d+)/semester-(\\d+)/", yearGroup: 1, termGroup: 2 },
      { regex: "^semester-(\\d+)/", termGroup: 1 },
    ],
    thematicDir: "thematic",
    shortTitleTransforms: [
      { pattern: "\\s+and\\s+", flags: "gi", replace: " & " },
    ],
  },
  code: {
    langDotColors: {},
  },
};

export async function loadKbConfig(vaultRoot) {
  const configPath = path.join(vaultRoot, "kb.config.yaml");
  let parsed = {};
  try {
    const raw = await fs.readFile(configPath, "utf-8");
    const loaded = parseYaml(raw);
    if (loaded && typeof loaded === "object" && !Array.isArray(loaded)) {
      parsed = loaded;
    }
  } catch (err) {
    if (!err || err.code !== "ENOENT") {
      throw err;
    }
  }

  const rawSite = parsed.site || {};
  const rawTax = parsed.taxonomy || {};
  const rawConcepts = parsed.concepts || {};
  const rawMaps = parsed.maps || {};
  const rawCode = parsed.code || {};

  const areas = Array.isArray(rawTax.areas)
    ? rawTax.areas
        .filter((a) => a && typeof a === "object" && typeof a.id === "string" && a.id.trim())
        .map((a, idx) => ({
          id: a.id.trim(),
          label: String(a.label || a.id).trim(),
          color: String(a.color || "#94a3b8").trim(),
          order: typeof a.order === "number" ? a.order : idx + 1,
          subareas: Array.isArray(a.subareas) ? a.subareas.map((s) => String(s).trim()).filter(Boolean) : [],
        }))
    : [];

  const defaultLanguage = String(rawSite.defaultLanguage || DEFAULT_KB_CONFIG.site.defaultLanguage).trim().toLowerCase() || "en";
  const languages = Array.isArray(rawSite.languages) && rawSite.languages.length > 0
    ? rawSite.languages.map((l) => String(l).trim().toLowerCase()).filter(Boolean)
    : [defaultLanguage];
  if (!languages.includes(defaultLanguage)) {
    languages.unshift(defaultLanguage);
  }

  const siteId = String(rawSite.id || DEFAULT_KB_CONFIG.site.id).trim() || "kb";
  const rawPrefix = typeof rawSite.storagePrefix === "string" && rawSite.storagePrefix.trim()
    ? rawSite.storagePrefix.trim()
    : `${siteId}:`;

  return {
    site: {
      id: siteId,
      title: String(rawSite.title || DEFAULT_KB_CONFIG.site.title).trim(),
      brandName: String(rawSite.brandName || rawSite.title || DEFAULT_KB_CONFIG.site.brandName).trim(),
      kicker: String(rawSite.kicker ?? DEFAULT_KB_CONFIG.site.kicker).trim(),
      lead: String(rawSite.lead ?? DEFAULT_KB_CONFIG.site.lead).trim(),
      metaDescription: String(rawSite.metaDescription || rawSite.lead || DEFAULT_KB_CONFIG.site.metaDescription).trim(),
      storagePrefix: rawPrefix,
      defaultLanguage,
      languages,
    },
    taxonomy: {
      defaultArea: String(rawTax.defaultArea || areas[0]?.id || DEFAULT_KB_CONFIG.taxonomy.defaultArea).trim(),
      areas,
    },
    concepts: {
      summaryHeading: String(rawConcepts.summaryHeading || DEFAULT_KB_CONFIG.concepts.summaryHeading).trim(),
      requiredSections: Array.isArray(rawConcepts.requiredSections)
        ? rawConcepts.requiredSections.map((s) => String(s).trim()).filter(Boolean)
        : [],
    },
    maps: {
      periodPatterns:
        Array.isArray(rawMaps.periodPatterns) && rawMaps.periodPatterns.length > 0
          ? rawMaps.periodPatterns
          : DEFAULT_KB_CONFIG.maps.periodPatterns,
      thematicDir: String(rawMaps.thematicDir || DEFAULT_KB_CONFIG.maps.thematicDir).trim(),
      shortTitleTransforms: Array.isArray(rawMaps.shortTitleTransforms)
        ? rawMaps.shortTitleTransforms
        : DEFAULT_KB_CONFIG.maps.shortTitleTransforms,
    },
    code: {
      langDotColors:
        rawCode.langDotColors && typeof rawCode.langDotColors === "object"
          ? rawCode.langDotColors
          : {},
    },
  };
}

export function buildAreaMetaMap(config) {
  const map = {};
  for (const area of config?.taxonomy?.areas || []) {
    map[area.id] = {
      label: area.label,
      color: area.color,
      order: area.order,
    };
  }
  return map;
}
