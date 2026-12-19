import { useEffect, useRef } from "preact/hooks";
import { ArrowRight, Map as MapIcon } from "lucide-preact";
import type { KbDataset, ThemeMode, VisualStyle } from "../types";
import { buildNoteHash } from "../store/useKbRouter";
import { useMapContent } from "../store/useKbData";
import { formatMapPeriod, useI18n } from "../i18n";
import { bindCodeBlockControls } from "../utils/codeBlockActions";
import { renderMermaidHosts } from "../utils/mermaidTheme";
import type { ZoomDiagramTarget } from "./DiagramZoomModal";

interface MapReaderProps {
  dataset: KbDataset;
  slug: string;
  theme: ThemeMode;
  visualStyle: VisualStyle;
  onZoomDiagram: (target: ZoomDiagramTarget) => void;
}

export function MapReader({ dataset, slug, theme, visualStyle, onZoomDiagram }: MapReaderProps) {
  const { t } = useI18n();
  const map = dataset.maps[slug];
  const { content, loading, error } = useMapContent(map ? slug : null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root || !map || !content?.html) return;

    let cancelled = false;
    const cleanups: Array<() => void> = [];

    bindCodeBlockControls(root);
    void renderMermaidHosts(root, `map-mmd-${slug}`, theme, visualStyle, () => cancelled).then(
      () => {
        if (cancelled || !containerRef.current) return;
        for (const host of Array.from(
          containerRef.current.querySelectorAll<HTMLElement>(".mermaid-host")
        )) {
          host.classList.add("is-zoomable-diagram");
          let btn = host.querySelector<HTMLButtonElement>(":scope > .diagram-expand-btn");
          if (!btn) {
            btn = document.createElement("button");
            btn.type = "button";
            btn.className = "diagram-expand-btn";
            btn.title = t.note.expandDiagram;
            btn.setAttribute("aria-label", t.note.expandDiagram);
            btn.innerHTML =
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>';
            host.appendChild(btn);
          }
          const openZoom = (e: Event) => {
            e.preventDefault();
            e.stopPropagation();
            const svg = host.querySelector("svg");
            if (svg) onZoomDiagram({ kind: "svg", svgHtml: svg.outerHTML, title: map.title });
          };
          btn.addEventListener("click", openZoom);
          host.addEventListener("dblclick", openZoom);
          cleanups.push(() => {
            btn?.removeEventListener("click", openZoom);
            host.removeEventListener("dblclick", openZoom);
          });
        }
      }
    );

    return () => {
      cancelled = true;
      for (const fn of cleanups) fn();
    };
  }, [slug, theme, visualStyle, content?.html, map, t.note.expandDiagram, onZoomDiagram]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [slug]);

  if (!map) {
    return (
      <div class="empty-state">
        <h2>{t.map.notFoundTitle}</h2>
        <p>
          {t.note.returnHomePrefix} <a href="#/">{t.note.homeIndex}</a>.
        </p>
      </div>
    );
  }

  const firstSlug = map.orderedSlugs[0];

  return (
    <div class="note-container" ref={containerRef}>
      <header class="note-header">
        <div class="note-meta-bar">
          <div class="note-badges">
            <span class="area-pill">
              <MapIcon size={13} />
              {formatMapPeriod(map, t, "map")}
            </span>
            <span class="badge-muted">{t.map.conceptsCount(map.orderedSlugs.length)}</span>
          </div>
          {firstSlug && (
            <a href={buildNoteHash(firstSlug, map.slug)} class="btn-primary btn-sm">
              <span>{t.map.startOrderedRoute}</span>
              <ArrowRight size={14} />
            </a>
          )}
        </div>
        <h1 class="note-title">{map.title}</h1>
      </header>

      {error ? (
        <div class="empty-state">
          <p>{t.map.loadMapError}</p>
        </div>
      ) : loading || !content ? (
        <div class="note-loading-skeleton" aria-busy="true">
          <p>{t.map.loadingMap}</p>
        </div>
      ) : (
        <article
          class="kb-prose map-prose"
          dangerouslySetInnerHTML={{ __html: content.html }}
          onClick={(e) => {
            const link = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a.wikilink");
            if (!link?.dataset.slug) return;
            if (dataset.concepts[link.dataset.slug]) {
              e.preventDefault();
              window.location.hash = buildNoteHash(link.dataset.slug, map.slug);
            }
          }}
        />
      )}
    </div>
  );
}
