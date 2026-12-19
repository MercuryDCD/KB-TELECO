import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import { ArrowLeft, ArrowRight, ChevronDown, GitBranch, Info, Printer } from "lucide-preact";
import type { KbDataset, ThemeMode, VisualStyle } from "../types";
import { buildNoteHash } from "../store/useKbRouter";
import { useNoteContent } from "../store/useKbData";
import { useI18n } from "../i18n";
import { bindCodeBlockControls } from "../utils/codeBlockActions";
import { renderMermaidHosts } from "../utils/mermaidTheme";
import { computeAncestralPrereqSubgraph } from "./graph/graphLayout";
import type { ZoomDiagramTarget } from "./DiagramZoomModal";

interface NoteReaderProps {
  dataset: KbDataset;
  slug: string;
  routeMap: string | null;
  sectionHash: string;
  theme: ThemeMode;
  visualStyle: VisualStyle;
  onOpenAncestralGraph: (slug: string) => void;
  onZoomDiagram: (target: ZoomDiagramTarget) => void;
}

function attachDiagramZoomButtons(
  root: HTMLElement,
  expandLabel: string,
  onZoom: (target: ZoomDiagramTarget) => void
): () => void {
  const cleanups: Array<() => void> = [];

  const bindWrapper = (host: HTMLElement, getTarget: () => ZoomDiagramTarget | null) => {
    host.classList.add("is-zoomable-diagram");
    let btn = host.querySelector<HTMLButtonElement>(":scope > .diagram-expand-btn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "diagram-expand-btn";
      btn.title = expandLabel;
      btn.setAttribute("aria-label", expandLabel);
      btn.innerHTML =
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>';
      host.appendChild(btn);
    }
    const trigger = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      const target = getTarget();
      if (target) onZoom(target);
    };
    btn.addEventListener("click", trigger);
    host.addEventListener("dblclick", trigger);
    cleanups.push(() => {
      btn?.removeEventListener("click", trigger);
      host.removeEventListener("dblclick", trigger);
    });
  };

  for (const host of Array.from(root.querySelectorAll<HTMLElement>(".mermaid-host"))) {
    bindWrapper(host, () => {
      const svg = host.querySelector("svg");
      if (!svg) return null;
      return { kind: "svg", svgHtml: svg.outerHTML };
    });
  }

  for (const fig of Array.from(root.querySelectorAll<HTMLElement>("figure"))) {
    const img = fig.querySelector<HTMLImageElement>("img");
    if (!img) continue;
    const caption = fig.querySelector("figcaption")?.textContent?.trim();
    bindWrapper(fig, () => ({
      kind: "image",
      src: img.currentSrc || img.src,
      alt: img.alt || caption || "",
      title: caption || img.alt || undefined,
    }));
  }

  return () => {
    for (const fn of cleanups) fn();
  };
}

export function NoteReader({
  dataset,
  slug,
  routeMap,
  sectionHash,
  theme,
  visualStyle,
  onOpenAncestralGraph,
  onZoomDiagram,
}: NoteReaderProps) {
  const { t } = useI18n();
  const concept = dataset.concepts[slug];
  const { content, loading, error } = useNoteContent(concept ? slug : null);
  const articleRef = useRef<HTMLElement>(null);
  const [metaOpen, setMetaOpen] = useState(false);

  const areaMeta = dataset.areas.find((a) => a.area === concept?.area);

  const ancestralCount = useMemo(() => {
    if (!concept || concept.prerequisites.length === 0) return 0;
    const res = computeAncestralPrereqSubgraph(dataset.graph.nodes, dataset.graph.edges, slug);
    return Math.max(0, res.nodes.length - 1);
  }, [concept, dataset.graph.nodes, dataset.graph.edges, slug]);

  // Close metadata drawer when changing notes
  useEffect(() => {
    setMetaOpen(false);
  }, [slug]);

  // Render Mermaid diagrams, bind code controls & attach zoom triggers once HTML loads
  useEffect(() => {
    const root = articleRef.current;
    if (!root || !content?.html) return;

    let cancelled = false;
    let detachZoom: (() => void) | null = null;

    bindCodeBlockControls(root);
    void renderMermaidHosts(root, `mmd-${slug}`, theme, visualStyle, () => cancelled).then(() => {
      if (!cancelled && articleRef.current) {
        detachZoom = attachDiagramZoomButtons(
          articleRef.current,
          t.note.expandDiagram,
          onZoomDiagram
        );
      }
    });

    return () => {
      cancelled = true;
      if (detachZoom) detachZoom();
    };
  }, [slug, theme, visualStyle, content?.html, t.note.expandDiagram, onZoomDiagram]);

  // Scroll to top or section hash on navigation / after HTML mounts
  useEffect(() => {
    if (sectionHash) {
      const target = document.getElementById(sectionHash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    if (!sectionHash) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [slug, sectionHash, content?.html]);

  if (!concept) {
    return (
      <div class="empty-state">
        <h2>{t.note.notFoundTitle}</h2>
        <p>
          {t.note.returnHomePrefix} <a href="#/">{t.note.homeIndex}</a>.
        </p>
      </div>
    );
  }

  // Compute coherent Prev / Next sequence
  let sequence: string[] = [];
  let sequenceLabel = "";
  let activeRouteForLinks: string | null = null;

  if (routeMap && dataset.maps[routeMap]?.orderedSlugs.includes(slug)) {
    sequence = dataset.maps[routeMap].orderedSlugs;
    sequenceLabel = dataset.maps[routeMap].shortTitle || dataset.maps[routeMap].subject;
    activeRouteForLinks = routeMap;
  } else if (areaMeta) {
    sequence = areaMeta.orderedSlugs;
    sequenceLabel = areaMeta.label;
  }

  const currentIdx = sequence.indexOf(slug);
  const prevSlug = currentIdx > 0 ? sequence[currentIdx - 1] : null;
  const nextSlug =
    currentIdx >= 0 && currentIdx < sequence.length - 1 ? sequence[currentIdx + 1] : null;
  const prevConcept = prevSlug ? dataset.concepts[prevSlug] : null;
  const nextConcept = nextSlug ? dataset.concepts[nextSlug] : null;

  const handleProseClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    const link = target?.closest<HTMLAnchorElement>("a.wikilink");
    if (!link) return;
    const targetSlug = link.dataset.slug;
    const targetHash = link.dataset.hash;
    if (!targetSlug) return;

    if (dataset.concepts[targetSlug]) {
      e.preventDefault();
      const preserveRoute =
        activeRouteForLinks &&
        dataset.maps[activeRouteForLinks]?.orderedSlugs.includes(targetSlug)
          ? activeRouteForLinks
          : null;
      window.location.hash = buildNoteHash(targetSlug, preserveRoute, targetHash);
    }
  };

  return (
    <div class="note-container">
      <header class="note-header">
        <div class="note-meta-bar">
          <div class="note-badges">
            <span class="area-pill">
              <span class="area-dot" style={{ backgroundColor: areaMeta?.color || "#94a3b8" }} />
              {areaMeta?.label || concept.area}
            </span>
            {(concept.areas || []).slice(1).map((secArea) => {
              const secMeta = dataset.areas.find((a) => a.area === secArea);
              return (
                <span
                  key={secArea}
                  class="area-pill is-secondary"
                  title={t.note.relatedOverlappingArea}
                >
                  <span
                    class="area-dot"
                    style={{ backgroundColor: secMeta?.color || "#94a3b8" }}
                  />
                  {secMeta?.label || secArea}
                </span>
              );
            })}
            {activeRouteForLinks && (
              <a href={`#/map/${activeRouteForLinks}`} class="route-pill">
                {dataset.maps[activeRouteForLinks].subject}
              </a>
            )}
          </div>

          <div class="note-header-actions">
            <button
              type="button"
              class="meta-toggle-btn"
              onClick={() => window.print()}
              title={t.note.printNoteTitle}
              aria-label={t.note.printNoteTitle}
            >
              <Printer size={14} />
              <span class="hide-sm">{t.note.printNote}</span>
            </button>

            <button
              type="button"
              class="meta-toggle-btn"
              aria-expanded={metaOpen}
              onClick={() => setMetaOpen((v) => !v)}
              title={t.note.detailsTitle}
            >
              <Info size={14} />
              <span>{t.note.details}</span>
              <ChevronDown size={13} class={metaOpen ? "rotated" : ""} />
            </button>
          </div>
        </div>

        {metaOpen && (
          <div class="meta-details-card">
            <div>
              <strong>{t.note.status}:</strong> <code>{concept.status}</code>
            </div>
            <div>
              <strong>{t.note.subarea}:</strong> <code>{concept.subarea || "—"}</code>
            </div>
            <div>
              <strong>{t.note.updated}:</strong> <span>{concept.updated || "—"}</span>
            </div>
            <div>
              <strong>{t.note.sources}:</strong>{" "}
              {concept.sources.length ? concept.sources.join(", ") : "—"}
            </div>
            {concept.aliases.length > 0 && (
              <div class="meta-aliases">
                <strong>{t.note.aliases}:</strong> {concept.aliases.join(" · ")}
              </div>
            )}
          </div>
        )}

        <h1 class="note-title">{concept.title}</h1>

        {concept.prerequisites.length > 0 && (
          <div class="prereq-strip">
            <span class="prereq-label">{t.note.prerequisitesLabel}</span>
            <div class="prereq-chips">
              {concept.prerequisites.map((pSlug) => {
                const p = dataset.concepts[pSlug];
                if (!p) return null;
                return (
                  <a
                    key={pSlug}
                    href={buildNoteHash(pSlug, activeRouteForLinks)}
                    class="prereq-chip"
                    data-slug={pSlug}
                  >
                    {p.title}
                  </a>
                );
              })}
              {ancestralCount > 0 && (
                <button
                  type="button"
                  class="prereq-path-btn"
                  onClick={() => onOpenAncestralGraph(slug)}
                  title={t.note.prerequisitePathTitle}
                >
                  <GitBranch size={12} />
                  <span>{t.note.prerequisitePathBtn(ancestralCount)}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {error ? (
        <div class="empty-state">
          <p>{t.note.loadNoteError}</p>
        </div>
      ) : loading || !content ? (
        <div class="note-loading-skeleton" aria-busy="true">
          <p>{t.note.loadingNote}</p>
        </div>
      ) : (
        <article
          ref={articleRef}
          class="kb-prose"
          onClick={handleProseClick}
          dangerouslySetInnerHTML={{ __html: content.html }}
        />
      )}

      {(prevConcept || nextConcept) && (
        <nav class="note-pager" aria-label={t.note.pagerAria}>
          <div class="pager-context">
            {t.note.readingOrder} <strong>{sequenceLabel}</strong> ({currentIdx + 1}/
            {sequence.length})
          </div>
          <div class="pager-links">
            {prevConcept ? (
              <a
                href={buildNoteHash(prevConcept.slug, activeRouteForLinks)}
                class="pager-card prev"
                data-slug={prevConcept.slug}
              >
                <span class="pager-dir">
                  <ArrowLeft size={14} /> {t.note.previous}
                </span>
                <span class="pager-title">{prevConcept.title}</span>
              </a>
            ) : (
              <div />
            )}
            {nextConcept ? (
              <a
                href={buildNoteHash(nextConcept.slug, activeRouteForLinks)}
                class="pager-card next"
                data-slug={nextConcept.slug}
              >
                <span class="pager-dir">
                  {t.note.next} <ArrowRight size={14} />
                </span>
                <span class="pager-title">{nextConcept.title}</span>
              </a>
            ) : (
              <div />
            )}
          </div>
        </nav>
      )}
    </div>
  );
}
