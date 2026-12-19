import fs from "node:fs/promises";
import path from "node:path";

export function toPosix(p) {
  return p.split(path.sep).join("/");
}

export function foldDiacritics(text) {
  return String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function escapeRegex(text) {
  return String(text || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function walkFiles(dir, predicate) {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    const out = [];
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        out.push(...(await walkFiles(full, predicate)));
      } else if (entry.isFile() && predicate(full, entry.name)) {
        out.push(full);
      }
    }
    return out.sort();
  } catch (err) {
    if (err && err.code === "ENOENT") return [];
    throw err;
  }
}

export function capitalizeFirst(text) {
  const s = String(text || "").trim();
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const DEFAULT_SHORT_TITLE_TRANSFORMS = [
  { pattern: "\\s+and\\s+", flags: "gi", replace: " & " },
];

export function parseSubjectMeta(subject, data = {}, transforms = DEFAULT_SHORT_TITLE_TRANSFORMS) {
  const full = capitalizeFirst(subject);
  const parenMatch = /^(.*?)\s*\(([^)]+)\)\s*$/.exec(full);

  const explicitSubtitle =
    typeof data.subtitle === "string" && data.subtitle.trim() ? data.subtitle.trim() : "";
  const subtitle = explicitSubtitle || (parenMatch ? parenMatch[2].trim() : "");

  const explicitShort =
    typeof data.short_title === "string" && data.short_title.trim() ? data.short_title.trim() : "";
  if (explicitShort) {
    return { shortTitle: capitalizeFirst(explicitShort), subtitle };
  }

  const base = parenMatch ? parenMatch[1].trim() : full;
  let compacted = base;
  for (const rule of transforms || []) {
    if (!rule || typeof rule.pattern !== "string") continue;
    try {
      const re = new RegExp(rule.pattern, rule.flags || "");
      compacted = compacted.replace(re, String(rule.replace ?? ""));
    } catch {
      // ignore malformed user regex
    }
  }
  compacted = compacted.replace(/\s{2,}/g, " ").trim();

  return {
    shortTitle: capitalizeFirst(compacted || base),
    subtitle,
  };
}

export function parseMapPeriod(relPosixPath, config) {
  const patterns = config?.maps?.periodPatterns || [
    { regex: "^year-(\\d+)/semester-(\\d+)/", yearGroup: 1, termGroup: 2 },
    { regex: "^semester-(\\d+)/", termGroup: 1 },
  ];

  for (const pat of patterns) {
    if (!pat || typeof pat.regex !== "string") continue;
    let re;
    try {
      re = new RegExp(pat.regex, "i");
    } catch {
      continue;
    }
    const m = re.exec(relPosixPath);
    if (!m) continue;

    const year = pat.yearGroup && m[pat.yearGroup] ? Number(m[pat.yearGroup]) : null;
    const term = pat.termGroup && m[pat.termGroup] ? Number(m[pat.termGroup]) : null;
    const pad = (n) => (n === null || Number.isNaN(n) ? "00" : String(n).padStart(2, "0"));
    const sortKey = `${pad(year)}-${pad(term)}`;
    const periodKey =
      year !== null && term !== null
        ? `Y${pad(year)}-T${pad(term)}`
        : year !== null
          ? `Y${pad(year)}`
          : term !== null
            ? `T${pad(term)}`
            : null;

    return {
      category: "period",
      year,
      term,
      periodKey,
      sortKey,
    };
  }

  return {
    category: "thematic",
    year: null,
    term: null,
    periodKey: null,
    sortKey: "99-99",
  };
}

export function formatPeriodLabelForLanguage(period, lang = "en") {
  if (!period || period.category !== "period") return null;
  const isEs = String(lang).toLowerCase().startsWith("es");
  const { year, term } = period;
  if (year !== null && term !== null) {
    return isEs ? `Curso ${year} · Cuatrimestre ${term}` : `Year ${year} · Semester ${term}`;
  }
  if (year !== null) {
    return isEs ? `Curso ${year}` : `Year ${year}`;
  }
  if (term !== null) {
    return isEs ? `Cuatrimestre ${term}` : `Semester ${term}`;
  }
  return null;
}

export function formatSlugTitle(slug) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function extractH1Title(content) {
  const match = /^#\s+(.+)$/m.exec(content);
  return match ? match[1].trim() : "";
}

export function normalizeWikilinkTarget(raw) {
  const cleaned = String(raw)
    .replace(/^["'\s]+|["'\s]+$/g, "")
    .replace(/^\[\[/, "")
    .replace(/\]\]$/, "");
  const [left, alias] = cleaned.split("|", 2);
  const [targetPart, hashPart] = left.split("#", 2);
  const target = targetPart.trim();
  const slug = path.basename(target.replace(/\.md$/i, ""));
  return {
    slug,
    target,
    hash: hashPart ? hashPart.trim() : "",
    alias: alias ? alias.trim() : "",
  };
}

export function slugifyHeading(text) {
  return foldDiacritics(text)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

export function extractTextFromAst(node) {
  if (!node) return "";
  if (typeof node.value === "string") return node.value;
  if (node.tagName === "annotation") return "";
  const classes = node.properties?.className;
  if (Array.isArray(classes) && classes.includes("katex-html")) {
    return "";
  }
  if (Array.isArray(node.children)) {
    return node.children.map(extractTextFromAst).join("");
  }
  return "";
}

export function extractSummary(body, summaryHeading = "Intuition & Invariant") {
  const withoutComments = body.replace(/<!--[\s\S]*?-->/g, "");
  const escapedHeading = escapeRegex(summaryHeading).replace(/\\\s+/g, "\\s+");
  const headingRe = new RegExp(
    `^##\\s+${escapedHeading}\\s*\\r?\\n([\\s\\S]*?)(?=\\r?\\n##\\s|(?![\\s\\S]))`,
    "im"
  );
  const sectionMatch = headingRe.exec(withoutComments);
  const region = sectionMatch ? sectionMatch[1] : withoutComments;
  for (const rawLine of region.split(/\r?\n/)) {
    const s = rawLine.trim();
    if (!s || s.startsWith("#") || s.startsWith(">") || s.startsWith("```") || s.startsWith("![[")) {
      continue;
    }
    const clean = s
      .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
      .replace(/\[\[([^\]]+)\]\]/g, "$1")
      .replace(/[*_`]/g, "")
      .replace(/\$([^$]+)\$/g, "$1");
    return clean.length > 220 ? clean.slice(0, 217).trimEnd() + "..." : clean;
  }
  return "";
}

export function extractPlainText(body) {
  return body
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/```mermaid[\s\S]*?```/g, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/[#>*_`$]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizeConceptAreas(data, defaultArea = "general") {
  const fallback = String(defaultArea || "general").trim() || "general";
  const primaryArea = String(data.area || fallback).trim() || fallback;
  const secondary = Array.isArray(data.secondary_areas)
    ? data.secondary_areas.map((a) => String(a).trim()).filter(Boolean)
    : [];
  const areas = [primaryArea];
  for (const sa of secondary) {
    if (!areas.includes(sa)) areas.push(sa);
  }
  return { primaryArea, areas };
}
