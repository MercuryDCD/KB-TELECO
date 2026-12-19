import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import { FileText, Map as MapIcon, Search, X } from "lucide-preact";
import type MiniSearchType from "minisearch";
import type { KbDataset } from "../types";
import { formatMapPeriod, useI18n } from "../i18n";

interface SearchResult {
  kind: "concept" | "map";
  slug: string;
  title: string;
  area?: string;
  areaColor?: string;
  subtitle: string;
  score: number;
}

interface CommandPaletteProps {
  open: boolean;
  dataset: KbDataset;
  onClose: () => void;
  onSelectConcept: (slug: string) => void;
  onSelectMap: (slug: string) => void;
}

interface IndexedDoc {
  kind: "concept" | "map";
  slug: string;
}

function foldDiacritics(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

let searchIndexCache: MiniSearchType<IndexedDoc> | null = null;
let searchIndexPromise: Promise<MiniSearchType<IndexedDoc>> | null = null;

async function loadSearchIndex(): Promise<MiniSearchType<IndexedDoc>> {
  if (searchIndexCache) return searchIndexCache;
  if (!searchIndexPromise) {
    searchIndexPromise = Promise.all([
      import("minisearch"),
      fetch("./data/search-index.json").then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      }),
    ]).then(([{ default: MiniSearch }, rawJson]) => {
      const index = MiniSearch.loadJSON<IndexedDoc>(rawJson, {
        fields: ["title", "aliases", "toc", "summary", "plainText", "areas"],
        storeFields: ["kind", "slug"],
        processTerm: (term) => foldDiacritics(term.toLowerCase()),
      });
      searchIndexCache = index;
      return index;
    });
  }
  return searchIndexPromise;
}

export function CommandPalette({
  open,
  dataset,
  onClose,
  onSelectConcept,
  onSelectMap,
}: CommandPaletteProps) {
  const { t } = useI18n();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [searchIndex, setSearchIndex] = useState<MiniSearchType<IndexedDoc> | null>(
    () => searchIndexCache
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setQuery("");
      setSelectedIdx(0);
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
      if (!searchIndexCache) {
        void loadSearchIndex()
          .then((idx) => setSearchIndex(idx))
          .catch(() => {});
      }
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback light-dismiss for Safari
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const results = useMemo<SearchResult[]>(() => {
    const areaColor = new Map(dataset.areas.map((a) => [a.area, a.color]));
    const areaLabel = new Map(dataset.areas.map((a) => [a.area, a.label]));
    const trimmed = query.trim();
    const folded = foldDiacritics(trimmed.toLowerCase());

    if (!folded) {
      const mapItems: SearchResult[] = dataset.mapOrder.map((slug) => {
        const m = dataset.maps[slug];
        const metaPart = `${formatMapPeriod(m, t, "short")} · ${t.palette.conceptsCount(m.orderedSlugs.length)}`;
        return {
          kind: "map",
          slug: m.slug,
          title: m.shortTitle || m.subject,
          subtitle: m.subtitle ? `${m.subtitle} — ${metaPart}` : metaPart,
          score: 100,
        };
      });
      const conceptItems: SearchResult[] = dataset.areas.flatMap((a) =>
        a.orderedSlugs.map((slug) => {
          const c = dataset.concepts[slug];
          return {
            kind: "concept" as const,
            slug: c.slug,
            title: c.title,
            area: areaLabel.get(c.area) || c.area,
            areaColor: a.color,
            subtitle: c.aliases.slice(0, 3).join(" · ") || c.summary,
            score: 50,
          };
        })
      );
      return [...mapItems, ...conceptItems].slice(0, 14);
    }

    const formatConceptResult = (slug: string, score: number): SearchResult | null => {
      const c = dataset.concepts[slug];
      if (!c) return null;
      const aliasHit = c.aliases.find((a) => foldDiacritics(a.toLowerCase()).includes(folded));
      const tocHit = c.toc.find((h) => foldDiacritics(h.text.toLowerCase()).includes(folded));
      let subtitle = c.summary;
      if (aliasHit) {
        subtitle = `${t.palette.aliasPrefix} ${aliasHit} — ${c.summary}`;
      } else if (tocHit) {
        subtitle = `${t.palette.sectionPrefix} ${tocHit.text}`;
      }
      const secondaryLabels = (c.areas || [])
        .slice(1)
        .map((id) => areaLabel.get(id) || id);
      return {
        kind: "concept",
        slug: c.slug,
        title: c.title,
        area: secondaryLabels.length
          ? `${areaLabel.get(c.area) || c.area} (+${secondaryLabels.length})`
          : areaLabel.get(c.area) || c.area,
        areaColor: areaColor.get(c.area) || "#94a3b8",
        subtitle,
        score,
      };
    };

    const formatMapResult = (slug: string, score: number): SearchResult | null => {
      const m = dataset.maps[slug];
      if (!m) return null;
      return {
        kind: "map",
        slug: m.slug,
        title: m.shortTitle || m.subject,
        subtitle: m.subtitle ? `${m.subtitle} — ${m.summary}` : m.summary,
        score,
      };
    };

    if (searchIndex) {
      const hits = searchIndex.search(trimmed, {
        prefix: true,
        fuzzy: 0.2,
        combineWith: "AND",
        boost: { title: 6, aliases: 5, toc: 3, summary: 2, areas: 1.5, plainText: 1 },
      });

      const out: SearchResult[] = [];
      for (const hit of hits.slice(0, 16)) {
        const kind = hit.kind as "concept" | "map";
        const slug = String(hit.slug);
        const item =
          kind === "map" ? formatMapResult(slug, hit.score) : formatConceptResult(slug, hit.score);
        if (item) out.push(item);
      }
      return out;
    }

    // Instant fallback over manifest metadata while search-index.json finishes fetching
    const scored: SearchResult[] = [];
    for (const slug of dataset.mapOrder) {
      const m = dataset.maps[slug];
      const hay = foldDiacritics(
        `${m.shortTitle} ${m.subject} ${m.subtitle} ${m.summary}`.toLowerCase()
      );
      if (hay.includes(folded)) {
        const item = formatMapResult(slug, 80);
        if (item) scored.push(item);
      }
    }
    for (const c of Object.values(dataset.concepts)) {
      const hay = foldDiacritics(
        `${c.title} ${c.aliases.join(" ")} ${c.toc.map((h) => h.text).join(" ")} ${c.summary}`.toLowerCase()
      );
      if (hay.includes(folded)) {
        const titleFold = foldDiacritics(c.title.toLowerCase());
        const score = titleFold.startsWith(folded) ? 120 : titleFold.includes(folded) ? 95 : 60;
        const item = formatConceptResult(c.slug, score);
        if (item) scored.push(item);
      }
    }
    return scored.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, 16);
  }, [dataset, query, searchIndex, t]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  const choose = (item: SearchResult) => {
    dialogRef.current?.close();
    if (item.kind === "map") onSelectMap(item.slug);
    else onSelectConcept(item.slug);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter" && results[selectedIdx]) {
      e.preventDefault();
      choose(results[selectedIdx]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      dialogRef.current?.close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      class="palette-modal"
      closedby="any"
      aria-labelledby="palette-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = "";
        onClose();
      }}
    >
      <div class="palette-shell" onKeyDown={handleKeyDown}>
        <h1 id="palette-title" class="sr-only">
          {t.palette.srTitle}
        </h1>

        <div class="palette-input-row">
          <Search size={17} class="palette-search-icon" />
          <input
            ref={inputRef}
            type="search"
            autofocus
            placeholder={t.palette.placeholder}
            value={query}
            onInput={(e) => setQuery((e.target as HTMLInputElement).value)}
          />
          <button
            type="button"
            class="icon-btn"
            onClick={() => dialogRef.current?.close()}
            aria-label={t.palette.closeSearch}
          >
            <X size={16} />
          </button>
        </div>

        <ul class="palette-results" role="listbox" aria-label={t.palette.resultsAria}>
          {results.length === 0 ? (
            <li class="palette-empty">{t.palette.noMatches(query)}</li>
          ) : (
            results.map((item, idx) => (
              <li key={`${item.kind}:${item.slug}`}>
                <button
                  type="button"
                  role="option"
                  aria-selected={idx === selectedIdx}
                  class={`palette-item ${idx === selectedIdx ? "is-selected" : ""}`}
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={() => choose(item)}
                >
                  <span class="palette-item-icon">
                    {item.kind === "map" ? (
                      <MapIcon size={15} />
                    ) : (
                      <span
                        class="area-dot"
                        style={{ backgroundColor: item.areaColor || "#94a3b8" }}
                      />
                    )}
                  </span>
                  <span class="palette-item-body">
                    <span class="palette-item-title">
                      {item.title}
                      <span class="palette-kind-tag">
                        {item.kind === "map" ? t.palette.routeTag : item.area}
                      </span>
                    </span>
                    <span class="palette-item-sub">{item.subtitle}</span>
                  </span>
                  <FileText size={14} class="palette-enter-hint" />
                </button>
              </li>
            ))
          )}
        </ul>

        <footer class="palette-footer">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> {t.palette.navHint}
          </span>
          <span>
            <kbd>Enter</kbd> {t.palette.openHint}
          </span>
          <span>
            <kbd>Esc</kbd> {t.palette.closeHint}
          </span>
        </footer>
      </div>
    </dialog>
  );
}
