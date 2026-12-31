"""Validate Knowledge Base frontmatter, wikilinks, assets, orphans, and refresh maps/kb-index.md."""

from __future__ import annotations

import argparse
import json
import re
import sys
from collections import defaultdict
from pathlib import Path
from typing import Iterator

try:
    import yaml
except ImportError:  # pragma: no cover
    yaml = None

def resolve_kb_root(explicit: str | None = None) -> Path:
    if explicit:
        return Path(explicit).resolve()
    here = Path(__file__).resolve()
    for parent in here.parents:
        if (parent / "kb.config.yaml").is_file():
            return parent
    cwd = Path.cwd().resolve()
    if (cwd / "kb.config.yaml").is_file():
        return cwd
    if here.parent.name == "scripts":
        return here.parents[1]
    return here.parents[4]


ROOT = resolve_kb_root()
CONFIG_PATH = ROOT / "kb.config.yaml"
CONCEPTS_DIR = ROOT / "concepts"
MAPS_DIR = ROOT / "maps"
SOURCES_DIR = ROOT / "sources"
ASSETS_DIR = ROOT / "assets"
INDEX_PATH = MAPS_DIR / "kb-index.md"
OBSIDIAN_GRAPH_PATH = ROOT / ".obsidian" / "graph.json"


def set_kb_root(root: Path) -> None:
    global ROOT, CONFIG_PATH, CONCEPTS_DIR, MAPS_DIR, SOURCES_DIR, ASSETS_DIR, INDEX_PATH, OBSIDIAN_GRAPH_PATH
    ROOT = root.resolve()
    CONFIG_PATH = ROOT / "kb.config.yaml"
    CONCEPTS_DIR = ROOT / "concepts"
    MAPS_DIR = ROOT / "maps"
    SOURCES_DIR = ROOT / "sources"
    ASSETS_DIR = ROOT / "assets"
    INDEX_PATH = MAPS_DIR / "kb-index.md"
    OBSIDIAN_GRAPH_PATH = ROOT / ".obsidian" / "graph.json"

REQUIRED_CONCEPT_KEYS = {"area", "subarea", "sources", "status", "aliases", "prerequisites", "updated"}
SUMMARY_HEADING = "Intuition & Invariant"
RELATED_HEADING = "Related Concepts"
LINT_LANGUAGE = "en"
AREA_COLORS: dict[str, str] = {}
THEMATIC_DIR_NAME = "thematic"
REQUIRED_CONCEPT_SECTIONS = (
    "Intuition & Invariant",
    "Canonical Formalism",
    "Traps, Assumptions & Trade-offs",
    "Course Perspectives & Archive",
    "Related Concepts",
)
REQUIRED_COURSE_MAP_KEYS = {"subject", "source", "status", "updated"}
REQUIRED_THEMATIC_MAP_KEYS = {"subject", "status", "updated"}
REQUIRED_SOURCE_KEYS = {"subject", "status", "map_note", "updated"}
VALID_MAP_STATUS = {"in-progress", "completed"}
VALID_AREAS = {
    "math-stats",
    "prob-graphical",
    "ml-dl",
    "logic-kr",
    "search-planning",
    "systems",
}
AREA_SUBAREAS = {
    "math-stats": {
        "probability-and-statistics",
        "linear-algebra-and-geometry",
        "mathematical-optimization",
    },
    "prob-graphical": {
        "graphical-models",
        "causal-inference",
        "probabilistic-inference",
    },
    "ml-dl": {
        "ml-foundations",
        "supervised-and-unsupervised",
        "neural-architectures",
        "training-optimization",
        "neurosymbolic-and-hybrid",
    },
    "logic-kr": {
        "propositional-and-fol",
        "ontologies-and-temporal",
        "probabilistic-logic",
    },
    "search-planning": {
        "state-space-search",
        "constraint-satisfaction",
        "logic-programming",
        "planning-and-dynamics",
    },
    "systems": {
        "rule-and-execution-engines",
        "data-engineering",
        "ml-engineering-and-pipelines",
    },
}
VALID_CONCEPT_STATUS = {"seed", "consolidated"}
VALID_SOURCE_STATUS = {"planned", "in-progress", "completed"}
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
SOURCE_SLUG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")

WIKILINK_RE = re.compile(r"(!?)\[\[([^\[\]]+)\]\]")
MD_LINK_RE = re.compile(r"!?\[[^\]]*\]\(([^)\s]+)(?:\s+[\"'][^\"']*[\"'])?\)")
FENCE_RE = re.compile(r"^```.*?^```", re.MULTILINE | re.DOTALL)
MERMAID_FENCE_RE = re.compile(r"^```mermaid[ \t]*\r?\n(.*?)^```", re.MULTILINE | re.DOTALL)
INVALID_MERMAID_ARROW_RE = re.compile(r"<--(?!>)")
DISPLAY_MATH_RE = re.compile(r"\$\$.*?\$\$", re.DOTALL)
INLINE_MATH_TOKEN_RE = re.compile(r"(?<!\\)(?<!\$)\$(?!\$)([^$\n]+?)(?<!\\)(?<!\$)\$(?!\$)")
ABS_PATH_RE = re.compile(r"(?:[A-Za-z]:[/\\]|^/(?:Users|home|mnt|opt|var)/)", re.MULTILINE)
REFERENCE_LEAK_RE = re.compile(r"(?:MASTER IA|^Reference:)", re.MULTILINE)
FORBIDDEN_MAP_HEADING_RE = re.compile(r"^(?:Batch\s+\d+|Lecture\s+\d+|L\d+(?:\s*[-–]\s*L\d+)?)\b", re.IGNORECASE)
RAW_LATEX_LEAK_RE = re.compile(r"\\(?:documentclass|section\*?|subsection\*?|begin\{tcolorbox\})")
HTML_COMMENT_RE = re.compile(r"<!--.*?-->", re.DOTALL)
RELATED_SECTION_RE = re.compile(r"^##\s+Related Concepts\s*\n(.*?)(?=^##\s|\Z)", re.MULTILINE | re.DOTALL)
ABBREV_DOT_RE = re.compile(r"\b(e\.g|i\.e|vs|etc|Fig|Dr|Prof|Eq)\.", re.IGNORECASE)
WORD_TOKEN_RE = re.compile(r"[^\W_]+(?:'[^\W_]+)?", re.UNICODE)
MULTI_HYPHEN_RE = re.compile(r"\b[A-Za-z]+(?:-[A-Za-z]+){2,}\b")
PAREN_GROUP_RE = re.compile(r"\([^()\n]{2,140}\)")

# Standard 3+ part hyphenated terms exempted from stacked-compound lint (2-word hyphens are allowed).
DEFAULT_HYPHEN_ALLOWLIST = frozenset({
    "day-to-day",
    "end-to-end",
    "face-to-face",
    "k-nearest-neighbors",
    "many-to-many",
    "many-to-one",
    "one-to-many",
    "one-to-one",
    "out-of-bag",
    "out-of-fold",
    "out-of-sample",
    "rule-of-thumb",
    "schema-on-read",
    "schema-on-write",
    "side-by-side",
    "state-of-the-art",
    "step-by-step",
    "up-to-date",
})
HYPHEN_ALLOWLIST = DEFAULT_HYPHEN_ALLOWLIST
HYPHEN_ALLOW_PREFIXES = (
    "meta-",
    "non-commutative",
    "non-convex",
    "non-descendant",
    "non-overlapping",
    "semi-decidab",
    "pre-activation",
)
DEFAULT_JARGON_HINTS: dict[str, str] = {
    "pop": "prefer plain phrasing like 'pick from the waiting list'",
    "pops": "prefer plain phrasing like 'picks from the waiting list'",
    "popped": "prefer plain phrasing like 'picked from the waiting list'",
    "meta-level": "avoid vague meta-jargon; describe the concrete extra step",
    "pointwise": "prefer 'at each point' or 'at each state'",
    "monotonically": "prefer 'steadily' or 'without ever reversing'",
    # Global English B1/B2 anti-idiom hints (replace native slang/idioms with literal terms)
    "budge": "Global English: prefer 'change' or 'move'",
    "tame": "Global English: prefer 'reduce' or 'compress'",
    "bogus": "Global English: prefer 'fake' or 'invalid'",
    "wipeout": "Global English: prefer 'empty result' or 'complete elimination'",
    "snaps to": "Global English: prefer 'jumps to' or 'moves directly to'",
    "shoots to": "Global English: prefer 'grows rapidly toward' or 'jumps to'",
    "blows up": "Global English: prefer 'grows rapidly' or 'diverges'",
    "nudging": "Global English: prefer 'changing slightly' or 'adjusting'",
    "nudge": "Global English: prefer 'change slightly' or 'adjust'",
    "blank filling": "Global English: prefer 'filling missing values' or 'imputation'",
    "stand-in": "Global English: prefer 'surrogate' or 'summary'",
    "razor thin": "Global English: prefer 'very small'",
    "crisps": "Global English: prefer 'potato chips' or 'snacks'",
    "hijack": "Global English: prefer 'dominate' or 'distort'",
    "hijacks": "Global English: prefer 'dominates' or 'distorts'",
    "lopsided": "Global English: prefer 'asymmetric' or 'skewed'",
}
OPAQUE_JARGON_HINTS: dict[str, str] = dict(DEFAULT_JARGON_HINTS)
OPAQUE_JARGON_RE = re.compile(
    r"\b(" + "|".join(re.escape(k) for k in sorted(OPAQUE_JARGON_HINTS, key=len, reverse=True)) + r")\b",
    re.IGNORECASE,
)

MAX_SENTENCE_WORDS = 30
MAX_AVG_SENTENCE_WORDS_EN = 18.0
MAX_AVG_SENTENCE_WORDS_ES = 20.0
MAX_PARENS_PER_1K = 20.0
MAX_PARENS_PER_LINE = 2
MAX_CONCEPT_PROSE_WORDS = 2300
MIN_READABILITY_SCORE = 55.0


def apply_kb_config() -> None:
    """Hydrate validator taxonomy, headings, and lint rules from root kb.config.yaml if present."""
    global VALID_AREAS, AREA_SUBAREAS, AREA_COLORS, REQUIRED_CONCEPT_SECTIONS
    global SUMMARY_HEADING, RELATED_HEADING, RELATED_SECTION_RE, REFERENCE_LEAK_RE
    global LINT_LANGUAGE, HYPHEN_ALLOWLIST, HYPHEN_ALLOW_PREFIXES
    global OPAQUE_JARGON_HINTS, OPAQUE_JARGON_RE, THEMATIC_DIR_NAME

    if yaml is None or not CONFIG_PATH.exists():
        return

    loaded = yaml.safe_load(CONFIG_PATH.read_text(encoding="utf-8")) or {}
    if not isinstance(loaded, dict):
        return

    taxonomy = loaded.get("taxonomy") or {}
    raw_areas = taxonomy.get("areas") if isinstance(taxonomy, dict) else None
    if isinstance(raw_areas, list):
        valid_areas: set[str] = set()
        area_subareas: dict[str, set[str]] = {}
        area_colors: dict[str, str] = {}
        for item in raw_areas:
            if not isinstance(item, dict) or not item.get("id"):
                continue
            aid = str(item["id"]).strip()
            valid_areas.add(aid)
            subs = item.get("subareas") or []
            area_subareas[aid] = {str(s).strip() for s in subs if str(s).strip()}
            if item.get("color"):
                area_colors[aid] = str(item["color"]).strip()
        VALID_AREAS = valid_areas
        AREA_SUBAREAS = area_subareas
        AREA_COLORS = area_colors

    concepts_cfg = loaded.get("concepts") or {}
    if isinstance(concepts_cfg, dict):
        if concepts_cfg.get("summaryHeading"):
            SUMMARY_HEADING = str(concepts_cfg["summaryHeading"]).strip()
        req_secs = concepts_cfg.get("requiredSections")
        if isinstance(req_secs, list) and req_secs:
            REQUIRED_CONCEPT_SECTIONS = tuple(str(s).strip() for s in req_secs if str(s).strip())
            RELATED_HEADING = REQUIRED_CONCEPT_SECTIONS[-1]
            RELATED_SECTION_RE = re.compile(
                rf"^##\s+{re.escape(RELATED_HEADING)}\s*\n(.*?)(?=^##\s|\Z)",
                re.MULTILINE | re.DOTALL,
            )

    maps_cfg = loaded.get("maps") or {}
    if isinstance(maps_cfg, dict) and maps_cfg.get("thematicDir"):
        THEMATIC_DIR_NAME = str(maps_cfg["thematicDir"]).strip()

    val_cfg = loaded.get("validation") or {}
    if isinstance(val_cfg, dict):
        if val_cfg.get("lintLanguage"):
            LINT_LANGUAGE = str(val_cfg["lintLanguage"]).strip().lower()
        leaks = val_cfg.get("forbiddenLeakPatterns")
        if isinstance(leaks, list):
            parts = [str(p).strip() for p in leaks if str(p).strip()]
            parts.append("^Reference:")
            REFERENCE_LEAK_RE = re.compile("(?:" + "|".join(parts) + ")", re.MULTILINE)
        extra_hyphens = val_cfg.get("extraHyphenAllowlist")
        if isinstance(extra_hyphens, list):
            HYPHEN_ALLOWLIST = DEFAULT_HYPHEN_ALLOWLIST | frozenset(
                {str(w).strip().lower() for w in extra_hyphens if str(w).strip()}
            )
        extra_prefixes = val_cfg.get("extraHyphenPrefixes")
        if isinstance(extra_prefixes, list):
            HYPHEN_ALLOW_PREFIXES = tuple(
                str(p).strip().lower() for p in extra_prefixes if str(p).strip()
            )
        jargon_hints = val_cfg.get("opaqueJargonHints")
        if isinstance(jargon_hints, dict):
            merged = dict(DEFAULT_JARGON_HINTS)
            for k, v in jargon_hints.items():
                key = str(k).strip().lower()
                val = str(v).strip()
                if not key:
                    continue
                if val:
                    merged[key] = val
                else:
                    merged.pop(key, None)
            OPAQUE_JARGON_HINTS = merged
            if OPAQUE_JARGON_HINTS:
                OPAQUE_JARGON_RE = re.compile(
                    r"\b(" + "|".join(re.escape(k) for k in sorted(OPAQUE_JARGON_HINTS, key=len, reverse=True)) + r")\b",
                    re.IGNORECASE,
                )
            else:
                OPAQUE_JARGON_RE = re.compile(r"(?!x)x")


def hex_to_obsidian_rgb(hex_color: str) -> int:
    cleaned = hex_color.strip().lstrip("#")
    if len(cleaned) == 6:
        try:
            return int(cleaned, 16)
        except ValueError:
            pass
    return 0x94A3B8


def sync_obsidian_graph_colors() -> None:
    """Sync .obsidian/graph.json colorGroups from kb.config.yaml taxonomy colors."""
    if not AREA_COLORS:
        print("SYNC:  No taxonomy colors configured in kb.config.yaml; skipped .obsidian/graph.json.")
        return
    data: dict[str, object] = {}
    if OBSIDIAN_GRAPH_PATH.exists():
        try:
            loaded = json.loads(OBSIDIAN_GRAPH_PATH.read_text(encoding="utf-8"))
            if isinstance(loaded, dict):
                data = loaded
        except json.JSONDecodeError:
            data = {}
    data["colorGroups"] = [
        {"query": f"[area:{area_id}]", "color": {"a": 1, "rgb": hex_to_obsidian_rgb(color)}}
        for area_id, color in AREA_COLORS.items()
    ]
    OBSIDIAN_GRAPH_PATH.parent.mkdir(parents=True, exist_ok=True)
    OBSIDIAN_GRAPH_PATH.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    print(f"SYNC:  Updated {OBSIDIAN_GRAPH_PATH.relative_to(ROOT).as_posix()} with {len(AREA_COLORS)} area color groups.")


def print_graph_report(
    concept_meta: dict[str, dict[str, object]],
    prereq_graph: dict[str, list[str]],
    prose_concept_links: dict[str, set[str]],
) -> None:
    """Print pure-Python topological and structural graph metrics for Wiki Health Checks."""
    stems = sorted(concept_meta.keys())
    dependents: dict[str, set[str]] = {s: set() for s in stems}
    prereq_edges = 0
    for child, prereqs in prereq_graph.items():
        for p in prereqs:
            if p in dependents and p != child:
                dependents[p].add(child)
                prereq_edges += 1

    # Longest prerequisite chain depth (memoized DFS, cycle-safe)
    depth_memo: dict[str, int] = {}
    visiting: set[str] = set()

    def dag_depth(node: str) -> int:
        if node in depth_memo:
            return depth_memo[node]
        if node in visiting:
            return 0
        visiting.add(node)
        best = 0
        for p in prereq_graph.get(node, []):
            if p in concept_meta and p != node:
                best = max(best, 1 + dag_depth(p))
        visiting.remove(node)
        depth_memo[node] = best
        return best

    depths = {s: dag_depth(s) for s in stems}
    max_depth = max(depths.values(), default=0)
    deepest_nodes = [s for s, d in depths.items() if d == max_depth][:3]

    # Undirected degree & cross-area bridges
    in_degree: dict[str, int] = {s: len(dependents[s]) for s in stems}
    for src, targets in prose_concept_links.items():
        for tgt in targets:
            if tgt in in_degree:
                in_degree[tgt] += 1

    area_pair_edges: dict[tuple[str, str], int] = defaultdict(int)
    bridge_scores: list[tuple[int, str]] = []
    for s in stems:
        a1 = str(concept_meta[s].get("area") or "")
        sec = list(concept_meta[s].get("secondary_areas") or [])
        cross_links = 0
        neighbors = set(prereq_graph.get(s, [])) | dependents.get(s, set()) | prose_concept_links.get(s, set())
        for nb in neighbors:
            if nb not in concept_meta:
                continue
            a2 = str(concept_meta[nb].get("area") or "")
            if a1 and a2 and a1 != a2:
                cross_links += 1
                pair = tuple(sorted((a1, a2)))
                area_pair_edges[pair] += 1
        score = len(sec) * 3 + cross_links
        if score > 0:
            bridge_scores.append((score, s))

    top_foundations = sorted(stems, key=lambda s: (-len(dependents[s]), s))[:8]
    hub_seeds = sorted(
        [s for s in stems if concept_meta[s].get("status") == "seed"],
        key=lambda s: (-in_degree[s], s),
    )[:8]
    bridge_scores.sort(key=lambda item: (-item[0], item[1]))

    present_areas = sorted({str(m.get("area") or "") for m in concept_meta.values() if m.get("area")})
    disconnected_pairs = [
        (present_areas[i], present_areas[j])
        for i in range(len(present_areas))
        for j in range(i + 1, len(present_areas))
        if area_pair_edges.get((present_areas[i], present_areas[j]), 0) == 0
    ]

    print("\n--- Graph Health Report ---")
    print(f"Nodes: {len(stems)} | Prereq edges: {prereq_edges} | Max DAG depth: {max_depth} ({', '.join(deepest_nodes)})")
    print(
        "Top foundational hubs (by dependents): "
        + ", ".join(f"{s} ({len(dependents[s])})" for s in top_foundations if len(dependents[s]) > 0)
    )
    if bridge_scores:
        print(
            "Top cross-area bridges: "
            + ", ".join(f"{s} (score={sc})" for sc, s in bridge_scores[:6])
        )
    if hub_seeds:
        print(
            "Priority hub seeds: "
            + ", ".join(f"{s} (in={in_degree[s]})" for s in hub_seeds)
        )
    else:
        print("Priority hub seeds: none (all concepts consolidated)")
    if disconnected_pairs:
        print(
            "Area pairs with 0 cross-links (potential structural holes): "
            + ", ".join(f"{a}<->{b}" for a, b in disconnected_pairs)
        )
    else:
        print("Area connectivity: all active macro-areas are interconnected.")


def parse_frontmatter(text: str) -> tuple[dict, str]:
    """Return parsed YAML frontmatter dict and body text."""
    if yaml is None:  # pragma: no cover
        raise RuntimeError("PyYAML is required to parse KB frontmatter. Install it with 'pip install pyyaml'.")
    if not text.startswith("---"):
        return {}, text
    lines = text.splitlines()
    end_idx = None
    for i in range(1, len(lines)):
        if lines[i].strip() == "---":
            end_idx = i
            break
    if end_idx is None:
        return {}, text
    raw_yaml = "\n".join(lines[1:end_idx])
    body = "\n".join(lines[end_idx + 1 :])
    data = yaml.safe_load(raw_yaml) or {}
    return (data if isinstance(data, dict) else {}), body


def strip_code_and_display_math(body: str) -> str:
    """Remove fenced code blocks and $$...$$ blocks before inline checks."""
    cleaned = FENCE_RE.sub("", body)
    cleaned = DISPLAY_MATH_RE.sub("", cleaned)
    cleaned = re.sub(r"`[^`\n]+`", "", cleaned)
    return cleaned


def collect_notes(folder: Path) -> list[Path]:
    """Collect markdown files recursively under folder."""
    if not folder.exists():
        return []
    return sorted(p for p in folder.rglob("*.md") if p.is_file())


def extract_one_line_summary(body: str, limit: int = 140) -> str:
    """Grab the first clean line under the configured summary heading (or fallback to first body paragraph)."""
    cleaned = HTML_COMMENT_RE.sub("", body)
    escaped = re.escape(SUMMARY_HEADING).replace(r"\ ", r"\s+")
    section_match = re.search(
        rf"^##\s+{escaped}\s*\n(.*?)(?=^##\s|\Z)",
        cleaned,
        flags=re.MULTILINE | re.DOTALL | re.IGNORECASE,
    )
    region = section_match.group(1) if section_match else cleaned
    for line in region.splitlines():
        s = line.strip()
        if not s or s.startswith(("#", ">", "```", "![[")):
            continue
        s = re.sub(r"\[\[([^\]|]+)\|([^\]]+)\]\]", r"\2", s)
        s = re.sub(r"\[\[([^\]]+)\]\]", r"\1", s)
        s = s.replace(r"\*", "\x00STAR\x00")
        s = re.sub(r"[*_`]", "", s)
        s = s.replace("\x00STAR\x00", "*")
        if len(s) > limit:
            s = s[: limit - 3].rstrip() + "..."
        return s
    return "No summary yet."


def write_kb_index(entries: list[dict[str, object]]) -> None:
    """Regenerate maps/kb-index.md grouped by area and subarea for fast AI and human scanning."""
    by_area: dict[str, dict[str, list[dict[str, object]]]] = defaultdict(lambda: defaultdict(list))
    for item in entries:
        area = str(item.get("area") or "uncategorized")
        subarea = str(item.get("subarea") or "general")
        by_area[area][subarea].append(item)

    lines = [
        "# Knowledge Base Index",
        "",
        "> Auto-generated by `validate_kb.py`. Do not edit manually; read this catalog first to locate existing concepts before creating or querying.",
        "",
        f"Total concepts: **{len(entries)}**",
        "",
    ]
    if not entries:
        lines.append("_No concepts in `concepts/` yet. Start Phase A in `sources/<subject>.md`._")
    else:
        for area in sorted(by_area):
            area_count = sum(len(items) for items in by_area[area].values())
            lines.append(f"## {area} ({area_count})")
            for subarea in sorted(by_area[area]):
                lines.append(f"### {subarea}")
                for item in sorted(by_area[area][subarea], key=lambda d: str(d["stem"])):
                    stem = item["stem"]
                    status = item["status"]
                    sec_areas = item.get("secondary_areas") or []
                    sec_suffix = f", +{', +'.join(str(a) for a in sec_areas)}" if sec_areas else ""
                    sources = ", ".join(str(s) for s in (item["sources"] or [])) or "-"
                    summary = item["summary"]
                    lines.append(f"- [[{stem}]] (`{status}`{sec_suffix}, sources: {sources}) — {summary}")
                lines.append("")

    MAPS_DIR.mkdir(parents=True, exist_ok=True)
    INDEX_PATH.write_text("\n".join(lines).rstrip() + "\n", encoding="utf-8")


def iter_prose_lines(text: str) -> Iterator[tuple[int, str]]:
    """Yield (1-based line_no, line) for prose outside YAML, fences, display math, tables, and headings."""
    lines = text.splitlines()
    in_frontmatter = bool(lines and lines[0].strip() == "---")
    in_fence = False
    in_display_math = False
    in_comment = False

    for idx, raw in enumerate(lines, 1):
        stripped = raw.strip()
        if in_frontmatter:
            if idx > 1 and stripped == "---":
                in_frontmatter = False
            continue
        if stripped.startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        if stripped == "$$":
            in_display_math = not in_display_math
            continue
        if in_display_math:
            continue
        if in_comment:
            if "-->" in stripped:
                in_comment = False
            continue
        if "<!--" in stripped:
            if "-->" not in stripped:
                in_comment = True
            continue
        if not stripped or stripped.startswith(("#", "|", "![[", "![")) or stripped in ("---", "***"):
            continue
        if re.match(r"^>+\s*\[!", stripped):
            continue
        yield idx, raw


def count_syllables_en(word: str) -> int:
    """Heuristic English syllable counter (pure stdlib) for Flesch/FK-Grade."""
    w = re.sub(r"[^a-z]", "", word.lower())
    if not w:
        return 0
    if len(w) <= 3:
        return 1
    w = re.sub(r"(?:[^laeiouy]es|ed|[^laeiouy]e)$", "", w)
    w = re.sub(r"^y", "", w)
    groups = re.findall(r"[aeiouy]{1,2}", w)
    return max(1, len(groups))


def count_syllables_es(word: str) -> int:
    """Heuristic Spanish syllable counter (pure stdlib) for INFLESZ readability."""
    w = re.sub(r"[^a-záéíóúüñ]", "", word.lower())
    if not w:
        return 0
    # Split strong vowel hiatuses (a/e/o/á/é/ó/í/ú adjacent to strong vowels) before counting vowel nuclei.
    strong = set("aeoáéó")
    accented_weak = set("íú")
    vowels = set("aeiouáéíóúü")
    syllables = 0
    i = 0
    n = len(w)
    while i < n:
        if w[i] in vowels:
            syllables += 1
            j = i + 1
            while j < n and w[j] in vowels:
                prev, curr = w[j - 1], w[j]
                if (prev in strong and curr in strong) or (prev in accented_weak) or (curr in accented_weak):
                    break
                j += 1
            i = j
        else:
            i += 1
    return max(1, syllables)


def lint_prose_file(rel: str, text: str, is_concept: bool = True) -> tuple[list[str], dict[str, float]]:
    """Check one Markdown note for comprehensibility, parenthetical density, Global English idioms, and readability."""
    findings: list[str] = []
    total_sent_tokens = 0
    total_prose_words = 0
    total_sentences = 0
    total_syllables = 0
    total_parens = 0

    for line_no, raw in iter_prose_lines(text):
        s = re.sub(r"^>+\s*", "", raw.strip())
        s = re.sub(r"^[-*]\s+", "", s)
        s = re.sub(r"^\d+\.\s+", "", s)

        # Strip code, math, URLs, markdown links, and wikilinks before scanning compounds, idioms, and parentheses.
        clean_scan = re.sub(r"`[^`\n]+`", " ", s)
        clean_scan = re.sub(r"\$[^$\n]+\$", " ", clean_scan)
        clean_scan = re.sub(r"\[\[[^\[\]]+\]\]", " ", clean_scan)
        clean_scan = re.sub(r"https?://\S+", " ", clean_scan)
        clean_scan = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", clean_scan)

        line_parens = len(PAREN_GROUP_RE.findall(clean_scan))
        total_parens += line_parens
        if line_parens > MAX_PARENS_PER_LINE:
            findings.append(
                f"[{rel}:L{line_no}] Parenthetical overload ({line_parens} parenthetical groups on one line; move definitions to a sentence or bullet list)"
            )

        if LINT_LANGUAGE == "en":
            for token in MULTI_HYPHEN_RE.findall(clean_scan):
                lower = token.lower()
                if lower in HYPHEN_ALLOWLIST or lower.startswith(HYPHEN_ALLOW_PREFIXES):
                    continue
                findings.append(
                    f"[{rel}:L{line_no}] Stacked hyphenated compound {token!r} (3+ parts); unpack with prepositions"
                )
            jargon_scan = re.sub(r"[*_]", "", clean_scan)
            for jargon_match in OPAQUE_JARGON_RE.finditer(jargon_scan):
                term = jargon_match.group(1)
                if term == "POP":
                    continue
                trailing = jargon_scan[jargon_match.end() :]
                if term.lower().startswith("pop") and re.match(r"^\s+(?:open|up)\b", trailing, re.IGNORECASE):
                    continue
                hint = OPAQUE_JARGON_HINTS[term.lower()]
                findings.append(
                    f"[{rel}:L{line_no}] Opaque jargon/idiom {term!r}; {hint}"
                )

        # Normalize bullet lead-ins, links, and inline tokens before counting sentence words & readability.
        sent_scan = re.sub(r"^\*\*[^*]{1,60}:\*\*\s*", "", s)
        sent_scan = re.sub(r"^\[\[[^\[\]]+\]\]\s*[—–-]\s*", "", sent_scan)
        sent_scan = re.sub(r"\[\[([^\]|]+)\|([^\]]+)\]\]", r"\2", sent_scan)
        sent_scan = re.sub(r"\[\[([^\]]+)\]\]", "LINK", sent_scan)
        sent_scan = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", sent_scan)
        sent_scan = re.sub(r"\$[^$\n]+\$", "MATH", sent_scan)
        sent_scan = re.sub(r"`[^`\n]+`", "CODE", sent_scan)
        sent_scan = ABBREV_DOT_RE.sub(r"\1<DOT>", sent_scan)
        sent_scan = re.sub(r"(?<=\d)\.(?=\d)", "<DOT>", sent_scan)

        for sentence in re.split(r"(?<=[.!?])\s+", sent_scan):
            clean_sent = sentence.replace("<DOT>", ".").strip()
            words = WORD_TOKEN_RE.findall(clean_sent)
            if not words:
                continue
            prose_words = [w for w in words if w not in ("LINK", "MATH", "CODE") and any(ch.isalpha() for ch in w)]
            if prose_words:
                total_sentences += 1
                total_sent_tokens += len(words)
                total_prose_words += len(prose_words)
                if LINT_LANGUAGE == "es":
                    total_syllables += sum(count_syllables_es(w) for w in prose_words)
                else:
                    total_syllables += sum(count_syllables_en(w) for w in prose_words)
            if len(words) > MAX_SENTENCE_WORDS:
                preview = clean_sent if len(clean_sent) <= 80 else clean_sent[:77].rstrip() + "..."
                findings.append(f"[{rel}:L{line_no}] Sentence has {len(words)} words (> {MAX_SENTENCE_WORDS}): {preview}")

    metrics: dict[str, float] = {
        "words": float(total_prose_words),
        "sentences": float(total_sentences),
        "parens": float(total_parens),
    }
    if total_prose_words > 0 and total_sentences > 0:
        asl = total_prose_words / total_sentences
        asw = total_syllables / total_prose_words
        parens_per_1k = (total_parens * 1000.0) / total_prose_words
        if LINT_LANGUAGE == "es":
            readability = 206.835 - 62.3 * asw - asl
            readability_label = "INFLESZ"
            avg_limit = MAX_AVG_SENTENCE_WORDS_ES
        else:
            readability = 206.835 - 1.015 * asl - 84.6 * asw
            readability_label = "Flesch"
            avg_limit = MAX_AVG_SENTENCE_WORDS_EN
        metrics.update({"asl": asl, "parens_per_1k": parens_per_1k, "readability": readability})

        if is_concept and total_prose_words >= 100:
            if total_prose_words > MAX_CONCEPT_PROSE_WORDS:
                findings.append(
                    f"[{rel}] Prose budget exceeded ({total_prose_words} words > {MAX_CONCEPT_PROSE_WORDS}); consider splitting into two atomic notes"
                )
            if parens_per_1k > MAX_PARENS_PER_1K:
                findings.append(
                    f"[{rel}] High parenthetical density ({parens_per_1k:.1f}/1k words > {MAX_PARENS_PER_1K:.0f}); move glosses to sentences or lists"
                )
            if asl > avg_limit:
                findings.append(
                    f"[{rel}] High average sentence length ({asl:.1f} words/sentence > {avg_limit:.0f})"
                )
            if readability < MIN_READABILITY_SCORE:
                findings.append(
                    f"[{rel}] Low readability ({readability_label} {readability:.1f} < {MIN_READABILITY_SCORE:.0f}; simplify vocabulary and sentence structure)"
                )
    return findings, metrics


def extract_related_targets(text: str, valid_stems: set[str], own_stem: str) -> set[str]:
    """Return note stems linked inside the '## Related Concepts' section."""
    match = RELATED_SECTION_RE.search(text)
    if not match:
        return set()
    section = FENCE_RE.sub("", match.group(1))
    targets: set[str] = set()
    for is_embed, raw_target in WIKILINK_RE.findall(section):
        if is_embed == "!":
            continue
        target = raw_target.split("|", 1)[0].split("#", 1)[0].strip()
        target_stem = Path(target).stem if target.endswith(".md") else target
        if target_stem in valid_stems and target_stem != own_stem:
            targets.add(target_stem)
    return targets


def detect_prereq_cycles(prereq_graph: dict[str, list[str]]) -> list[list[str]]:
    """Return any directed cycles in the concept prerequisite graph."""
    state: dict[str, int] = {}
    cycles: list[list[str]] = []

    def dfs(node: str, trail: list[str]) -> None:
        state[node] = 1
        for nxt in prereq_graph.get(node, []):
            if nxt not in prereq_graph:
                continue
            if state.get(nxt) == 1:
                idx = trail.index(nxt) if nxt in trail else 0
                cycles.append(trail[idx:] + [nxt])
            elif state.get(nxt, 0) == 0:
                dfs(nxt, trail + [nxt])
        state[node] = 2

    for stem in sorted(prereq_graph):
        if state.get(stem, 0) == 0:
            dfs(stem, [stem])
    return cycles


def lint_backlinks(
    concept_files: list[Path],
    concept_stems: set[str],
    prose_concept_links: dict[str, set[str]],
    concept_rel: dict[str, str],
) -> list[str]:
    """Flag unidirectional Related Concepts links and prose links missing from Related Concepts."""
    rel_map: dict[str, set[str]] = {}
    for path in concept_files:
        text = path.read_text(encoding="utf-8")
        rel_map[path.stem] = extract_related_targets(text, concept_stems, path.stem)

    findings: list[str] = []
    for source_stem in sorted(rel_map):
        src_rel = concept_rel.get(source_stem, f"concepts/{source_stem}.md")
        for target_stem in sorted(rel_map[source_stem]):
            if source_stem not in rel_map.get(target_stem, set()):
                tgt_rel = concept_rel.get(target_stem, f"concepts/{target_stem}.md")
                findings.append(
                    f"[{src_rel}] Unidirectional Related Concepts link -> [[{target_stem}]] "
                    f"(missing back-link in {tgt_rel})"
                )
        extra_in_prose = sorted(prose_concept_links.get(source_stem, set()) - rel_map[source_stem])
        for target_stem in extra_in_prose:
            findings.append(
                f"[{src_rel}] Body links [[{target_stem}]] outside '## {RELATED_HEADING}'"
            )
    return findings


def validate_map_structure(rel: str, body: str, errors: list[str], lint_findings: list[str], run_lint: bool) -> None:
    """Validate conceptual-block headings, non-empty blocks, and optional web card summary hygiene in maps."""
    lines = body.splitlines()
    blocks: list[tuple[int, str, list[str]]] = []
    cur_line = 0
    cur_title = ""
    cur_lines: list[str] = []
    in_fence = False

    for line_no, raw in enumerate(lines, 1):
        stripped = raw.strip()
        if stripped.startswith("```"):
            in_fence = not in_fence
            if cur_title:
                cur_lines.append(raw)
            continue
        if in_fence:
            if cur_title:
                cur_lines.append(raw)
            continue
        h2 = re.match(r"^##\s+(.+)$", stripped)
        if h2:
            if cur_title:
                blocks.append((cur_line, cur_title, cur_lines))
            cur_line = line_no
            cur_title = h2.group(1).strip()
            cur_lines = []
            continue
        if cur_title:
            cur_lines.append(raw)
    if cur_title:
        blocks.append((cur_line, cur_title, cur_lines))

    for line_no, title, block_lines in blocks:
        if FORBIDDEN_MAP_HEADING_RE.match(title):
            errors.append(
                f"[{rel}:L{line_no}] Map heading {title!r} mirrors lectures or batches; use conceptual blocks"
            )
        meaningful = [
            ln.strip()
            for ln in block_lines
            if ln.strip() and not ln.strip().startswith("<!--") and ln.strip() != "---"
        ]
        if not meaningful:
            errors.append(f"[{rel}:L{line_no}] Empty map section '## {title}'")
        elif run_lint:
            for ln in meaningful:
                if ln.startswith(("#", "-", "*", ">", "```", "![")):
                    continue
                if "[[" in ln or "$" in ln:
                    lint_findings.append(
                        f"[{rel}] Block '## {title}' opening summary contains [[wikilink]] or $math$ (keep card summary plain text)"
                    )
                break


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate Knowledge Base and update maps/kb-index.md.")
    parser.add_argument(
        "--no-index",
        action="store_true",
        help="Validate without rewriting maps/kb-index.md.",
    )
    parser.add_argument(
        "--lint",
        action="store_true",
        help="Run non-blocking comprehensibility lint (>30-word sentences, parenthetical density, prose budget, readability, Global English idioms, stacked 3+ hyphen compounds) and Related Concepts back-link checks.",
    )
    parser.add_argument(
        "--sync-obsidian",
        action="store_true",
        help="Sync .obsidian/graph.json area colorGroups from kb.config.yaml.",
    )
    parser.add_argument(
        "--graph-report",
        action="store_true",
        help="Print topological and structural graph metrics (DAG depth, hubs, bridges, structural holes).",
    )
    parser.add_argument(
        "--root",
        default=None,
        help="Optional explicit path to the Knowledge Base root directory.",
    )
    args = parser.parse_args()

    if args.root:
        set_kb_root(Path(args.root))

    if yaml is None:  # pragma: no cover
        print("ERROR: PyYAML is required to validate this Knowledge Base. Install it with 'pip install pyyaml'.", file=sys.stderr)
        return 1

    apply_kb_config()
    if args.sync_obsidian:
        sync_obsidian_graph_colors()

    errors: list[str] = []
    warnings: list[str] = []

    concept_files = collect_notes(CONCEPTS_DIR)
    map_files = collect_notes(MAPS_DIR)
    all_source_notes = collect_notes(SOURCES_DIR)
    source_plan_files = [
        p
        for p in all_source_notes
        if p.name != "log.md" and "inbox" not in p.relative_to(SOURCES_DIR).parts
    ]
    known_source_stems = {p.stem for p in all_source_notes if p.name != "log.md"}
    asset_files = (
        {p.relative_to(ROOT).as_posix(): p for p in ASSETS_DIR.rglob("*") if p.is_file() and p.name != ".gitkeep"}
        if ASSETS_DIR.exists()
        else {}
    )
    asset_names: dict[str, Path] = {}
    for rel_asset, asset_path in asset_files.items():
        if asset_path.name in asset_names:
            other_rel = asset_names[asset_path.name].relative_to(ROOT).as_posix()
            errors.append(f"Duplicate asset filename '{asset_path.name}': {other_rel} vs {rel_asset} (keep assets/ flat)")
        asset_names[asset_path.name] = asset_path

    known_note_stems: dict[str, Path] = {}
    for path in concept_files + map_files + source_plan_files:
        stem = path.stem
        if stem in known_note_stems:
            errors.append(f"Duplicate note slug '{stem}': {known_note_stems[stem]} vs {path}")
        known_note_stems[stem] = path

    incoming_links: dict[str, int] = {p.stem: 0 for p in concept_files}
    index_entries: list[dict[str, object]] = []
    concept_stems = {p.stem for p in concept_files}
    concept_rel = {p.stem: p.relative_to(ROOT).as_posix() for p in concept_files}
    map_stems = {p.stem for p in map_files if p.resolve() != INDEX_PATH.resolve()}
    map_rel = {p.stem: p.relative_to(ROOT).as_posix() for p in map_files if p.resolve() != INDEX_PATH.resolve()}
    all_note_stems = set(known_note_stems.keys())
    prereq_graph: dict[str, list[str]] = {p.stem: [] for p in concept_files}
    concept_sources: dict[str, set[str]] = {p.stem: set() for p in concept_files}
    concept_related_all: dict[str, set[str]] = {}
    concept_meta: dict[str, dict[str, object]] = {}
    prose_concept_links: dict[str, set[str]] = {p.stem: set() for p in concept_files}

    for path in concept_files:
        rel = path.relative_to(ROOT).as_posix()
        text = path.read_text(encoding="utf-8")
        fm, body = parse_frontmatter(text)
        concept_meta[path.stem] = {
            "area": str(fm.get("area") or "").strip(),
            "secondary_areas": fm.get("secondary_areas") if isinstance(fm.get("secondary_areas"), list) else [],
            "status": str(fm.get("status") or "").strip(),
        }
        concept_related_all[path.stem] = extract_related_targets(text, all_note_stems, path.stem)
        missing = REQUIRED_CONCEPT_KEYS - set(fm.keys())
        if missing:
            errors.append(f"[{rel}] Missing frontmatter keys: {sorted(missing)}")
        else:
            primary_area = str(fm.get("area") or "").strip()
            if not primary_area:
                errors.append(f"[{rel}] 'area' must be a non-empty string")
            elif primary_area not in VALID_AREAS:
                warnings.append(f"[{rel}] Non-standard 'area' {primary_area!r} (expected one of {sorted(VALID_AREAS)})")
            subarea = str(fm.get("subarea") or "").strip()
            if not subarea:
                errors.append(f"[{rel}] 'subarea' must be a non-empty string")
            elif not SOURCE_SLUG_RE.match(subarea):
                errors.append(f"[{rel}] 'subarea' must be a kebab-case slug, got {subarea!r}")
            elif primary_area in AREA_SUBAREAS and subarea not in AREA_SUBAREAS[primary_area]:
                warnings.append(
                    f"[{rel}] Non-standard 'subarea' {subarea!r} for area {primary_area!r} "
                    f"(expected one of {sorted(AREA_SUBAREAS[primary_area])})"
                )
            sec_areas = fm.get("secondary_areas", [])
            if sec_areas is None:
                sec_areas = []
            if not isinstance(sec_areas, list):
                errors.append(f"[{rel}] 'secondary_areas' must be a YAML list")
            else:
                seen_sec: set[str] = set()
                for sa in sec_areas:
                    sa_str = str(sa).strip()
                    if sa_str == primary_area:
                        errors.append(f"[{rel}] 'secondary_areas' must not repeat primary area {primary_area!r}")
                    elif sa_str in seen_sec:
                        errors.append(f"[{rel}] Duplicate entry in 'secondary_areas': {sa_str!r}")
                    elif sa_str not in VALID_AREAS:
                        warnings.append(f"[{rel}] Non-standard secondary area {sa_str!r}")
                    seen_sec.add(sa_str)
            if fm.get("status") not in VALID_CONCEPT_STATUS:
                errors.append(f"[{rel}] Invalid status: {fm.get('status')!r}")
            if not isinstance(fm.get("sources"), list):
                errors.append(f"[{rel}] 'sources' must be a YAML list")
            else:
                for src in fm.get("sources", []):
                    src_str = str(src).strip()
                    if not SOURCE_SLUG_RE.match(src_str):
                        errors.append(
                            f"[{rel}] 'sources' entry must be a kebab-case slug (e.g. 'fundamentals-m3'), got {src!r}"
                        )
                    else:
                        concept_sources[path.stem].add(src_str)
                        if src_str not in known_source_stems:
                            warnings.append(f"[{rel}] Unknown source slug {src_str!r} (no matching file in sources/)")
            if not isinstance(fm.get("aliases"), list):
                errors.append(f"[{rel}] 'aliases' must be a YAML list")
            if not isinstance(fm.get("prerequisites"), list):
                errors.append(f"[{rel}] 'prerequisites' must be a YAML list")
            else:
                for prereq in fm.get("prerequisites", []):
                    for _, raw_target in WIKILINK_RE.findall(str(prereq)):
                        target_stem = Path(raw_target.split("|", 1)[0].split("#", 1)[0].strip()).stem
                        if target_stem and target_stem not in known_note_stems:
                            errors.append(f"[{rel}] Broken prerequisite wikilink: [[{raw_target}]]")
                        elif target_stem in concept_stems:
                            prereq_graph[path.stem].append(target_stem)
                            if target_stem not in concept_related_all[path.stem]:
                                errors.append(
                                    f"[{rel}] Prerequisite [[{target_stem}]] missing from '## {RELATED_HEADING}'"
                                )
            updated = str(fm.get("updated", ""))
            if not DATE_RE.match(updated):
                errors.append(f"[{rel}] 'updated' must match YYYY-MM-DD (got {updated!r})")

        no_code = FENCE_RE.sub("", body)
        prose_only = re.sub(r"`[^`\n]+`", "", no_code)
        if ABS_PATH_RE.search(prose_only) or REFERENCE_LEAK_RE.search(prose_only):
            errors.append(f"[{rel}] Decoupling violation: do not embed local paths, forbidden source names, or 'Reference:' in concepts")
        headings = set(re.findall(r"^##\s+(.+?)\s*$", no_code, re.MULTILINE))
        missing_sections = [sec for sec in REQUIRED_CONCEPT_SECTIONS if sec not in headings]
        if missing_sections:
            errors.append(f"[{rel}] Missing required sections: {missing_sections}")
        for leak in RAW_LATEX_LEAK_RE.findall(no_code):
            errors.append(f"[{rel}] Raw LaTeX macro leaked into Markdown: {leak}")
        for line_no, raw_line in enumerate(no_code.splitlines(), 1):
            if "$$" in raw_line:
                stripped_math = re.sub(r"^[\s>]+", "", raw_line).strip()
                if stripped_math != "$$":
                    errors.append(f"[{rel}:L{line_no}] Display math '$$' must sit on its own lines above and below")
                elif raw_line.startswith((" ", "\t", ">")):
                    errors.append(f"[{rel}:L{line_no}] Display math '$$' must sit on unindented root lines outside lists and callouts")
        inline_only = strip_code_and_display_math(body)
        for match in INLINE_MATH_TOKEN_RE.finditer(inline_only):
            inner = match.group(1)
            if inner != inner.strip():
                warnings.append(f"[{rel}] Inline math has spaces touching '$': ${inner}$")

        index_entries.append(
            {
                "stem": path.stem,
                "area": fm.get("area", "uncategorized"),
                "subarea": fm.get("subarea", "general"),
                "secondary_areas": fm.get("secondary_areas", [])
                if isinstance(fm.get("secondary_areas"), list)
                else [],
                "status": fm.get("status", "seed"),
                "sources": fm.get("sources", []) if isinstance(fm.get("sources"), list) else [],
                "summary": extract_one_line_summary(body),
            }
        )

    for path in source_plan_files:
        rel = path.relative_to(ROOT).as_posix()
        raw_text = path.read_text(encoding="utf-8")
        fm, _ = parse_frontmatter(raw_text)
        missing = REQUIRED_SOURCE_KEYS - set(fm.keys())
        if missing:
            errors.append(f"[{rel}] Missing frontmatter keys: {sorted(missing)}")
            continue
        status = fm.get("status")
        if status not in VALID_SOURCE_STATUS:
            errors.append(f"[{rel}] Invalid status: {status!r}")
        elif status == "completed":
            if fm.get("source_root"):
                errors.append(f"[{rel}] Completed source plan must remove 'source_root'")
            if ABS_PATH_RE.search(raw_text):
                errors.append(f"[{rel}] Completed source plan must not retain absolute paths")
        elif not fm.get("source_root"):
            errors.append(f"[{rel}] Active source plan requires 'source_root' until closed")

    for cycle in detect_prereq_cycles(prereq_graph):
        errors.append(f"Prerequisite cycle detected: {' -> '.join(cycle)}")

    map_concepts: dict[str, set[str]] = {}
    map_meta: dict[str, dict[str, str]] = {}
    lint_findings: list[str] = []

    for path in concept_files + map_files:
        if path.resolve() == INDEX_PATH.resolve():
            continue
        rel = path.relative_to(ROOT).as_posix()
        text = path.read_text(encoding="utf-8")
        no_code = FENCE_RE.sub("", text)
        is_map = path.stem in map_stems
        if is_map:
            fm_map, map_body = parse_frontmatter(text)
            is_thematic = THEMATIC_DIR_NAME in path.relative_to(MAPS_DIR).parts
            req_map_keys = REQUIRED_THEMATIC_MAP_KEYS if is_thematic else REQUIRED_COURSE_MAP_KEYS
            missing_map = req_map_keys - set(fm_map.keys())
            if missing_map:
                errors.append(f"[{rel}] Missing map frontmatter keys: {sorted(missing_map)}")
            map_status = str(fm_map.get("status") or "").strip()
            if map_status not in VALID_MAP_STATUS:
                errors.append(f"[{rel}] Invalid map status: {map_status!r}")
            map_updated = str(fm_map.get("updated") or "").strip()
            if not DATE_RE.match(map_updated):
                errors.append(f"[{rel}] Map 'updated' must match YYYY-MM-DD (got {map_updated!r})")
            raw_src = str(fm_map.get("source") or "")
            src_match = WIKILINK_RE.search(raw_src)
            src_slug = ""
            if src_match:
                src_slug = src_match.group(2).split("|", 1)[0].split("#", 1)[0].strip()
            elif not is_thematic:
                errors.append(f"[{rel}] Course map 'source' must link to a source plan like [[subject-slug]]")
            map_prose_only = re.sub(r"`[^`\n]+`", "", FENCE_RE.sub("", map_body))
            if ABS_PATH_RE.search(map_prose_only) or REFERENCE_LEAK_RE.search(map_prose_only):
                errors.append(f"[{rel}] Decoupling violation: do not embed local paths, forbidden source names, or 'Reference:' in maps")
            validate_map_structure(rel, map_body, errors, lint_findings, args.lint)
            map_meta[path.stem] = {
                "source": src_slug,
                "status": map_status,
            }
            map_concepts[path.stem] = set()

        for mermaid_block in MERMAID_FENCE_RE.findall(text):
            if INVALID_MERMAID_ARROW_RE.search(mermaid_block):
                errors.append(f"[{rel}] Invalid Mermaid reverse arrow '<--' (use '-->' or '<-->', or export a Dark Mode SVG)")

        for is_embed, raw_target in WIKILINK_RE.findall(no_code):
            target = raw_target.split("|", 1)[0].split("#", 1)[0].strip()
            if not target:
                continue
            if is_embed == "!" and ("." in Path(target).name):
                norm = target.lstrip("./")
                if norm not in asset_files and Path(target).name not in asset_names:
                    errors.append(f"[{rel}] Missing embedded asset: ![[{raw_target}]]")
                continue
            target_stem = Path(target).stem if target.endswith(".md") else target
            if target_stem not in known_note_stems:
                errors.append(f"[{rel}] Broken wikilink: [[{raw_target}]]")
            else:
                if target_stem in incoming_links and target_stem != path.stem:
                    incoming_links[target_stem] += 1
                if is_map and target_stem in concept_stems:
                    map_concepts[path.stem].add(target_stem)
                if path.stem in concept_stems and target_stem in concept_stems and target_stem != path.stem:
                    prose_concept_links[path.stem].add(target_stem)

        for md_target in MD_LINK_RE.findall(no_code):
            if md_target.startswith(("http://", "https://", "mailto:", "#")):
                continue
            clean_target = md_target.split("#", 1)[0]
            if not clean_target:
                continue
            resolved = (path.parent / clean_target).resolve()
            if not resolved.exists():
                errors.append(f"[{rel}] Missing Markdown target: {md_target}")

    for map_stem, linked_concepts in sorted(map_concepts.items()):
        meta = map_meta.get(map_stem, {})
        src_slug = meta.get("source", "")
        m_rel = map_rel.get(map_stem, f"maps/{map_stem}.md")
        for c_stem in sorted(linked_concepts):
            c_rel = concept_rel.get(c_stem, f"concepts/{c_stem}.md")
            if map_stem not in concept_related_all.get(c_stem, set()):
                errors.append(
                    f"[{c_rel}] Listed in {m_rel} but missing [[{map_stem}]] in '## {RELATED_HEADING}'"
                )
        if meta.get("status") == "completed" and src_slug:
            tagged = {s for s, srcs in concept_sources.items() if src_slug in srcs}
            for missing_c in sorted(tagged - linked_concepts):
                errors.append(
                    f"[{m_rel}] Completed map omits [[{missing_c}]] tagged with source '{src_slug}'"
                )
            for extra_c in sorted(linked_concepts - tagged):
                c_rel = concept_rel.get(extra_c, f"concepts/{extra_c}.md")
                errors.append(
                    f"[{c_rel}] Linked in completed {map_stem}.md but missing '{src_slug}' in YAML 'sources'"
                )

    for stem, count in incoming_links.items():
        if count == 0:
            c_rel = concept_rel.get(stem, f"concepts/{stem}.md")
            warnings.append(f"[{c_rel}] Orphan concept (0 incoming links from concepts/ or maps/)")

    concept_lint_metrics: list[dict[str, float]] = []
    if args.lint:
        lint_findings.extend(lint_backlinks(concept_files, concept_stems, prose_concept_links, concept_rel))
        for path in concept_files + map_files:
            if path.resolve() == INDEX_PATH.resolve():
                continue
            rel = path.relative_to(ROOT).as_posix()
            is_concept_note = path.stem in concept_stems
            file_findings, file_metrics = lint_prose_file(rel, path.read_text(encoding="utf-8"), is_concept=is_concept_note)
            lint_findings.extend(file_findings)
            if is_concept_note and "readability" in file_metrics:
                concept_lint_metrics.append(file_metrics)

    if not args.no_index and not errors:
        write_kb_index(index_entries)

    print(
        f"Scanned {len(concept_files)} concepts, {len(map_files)} maps, "
        f"{len(source_plan_files)} source plans, {len(asset_files)} assets."
    )
    if args.lint and concept_lint_metrics:
        n_m = len(concept_lint_metrics)
        avg_words = sum(m["words"] for m in concept_lint_metrics) / n_m
        avg_asl = sum(m["asl"] for m in concept_lint_metrics) / n_m
        avg_parens = sum(m["parens_per_1k"] for m in concept_lint_metrics) / n_m
        avg_read = sum(m["readability"] for m in concept_lint_metrics) / n_m
        read_lbl = "INFLESZ" if LINT_LANGUAGE == "es" else "Flesch"
        print(
            f"PROSE: Avg {avg_words:.0f} words/note | {avg_asl:.1f} words/sent | "
            f"{avg_parens:.1f} parens/1k | {read_lbl} {avg_read:.1f} ({n_m} concepts)"
        )
    for w in warnings:
        print(f"WARN:  {w}")
    for l in lint_findings:
        print(f"LINT:  {l}")
    for e in errors:
        print(f"ERROR: {e}")

    if args.graph_report:
        print_graph_report(concept_meta, prereq_graph, prose_concept_links)

    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
