import { useCallback, useEffect, useMemo, useState } from "preact/hooks";
import { ArrowUpRight, Maximize2, Network, X } from "lucide-preact";
import type { KbDataset, ThemeMode, VisualStyle } from "../types";
import type { GraphSettings } from "../store/useGraphSettings";
import { buildNoteHash } from "../store/useKbRouter";
import { useI18n } from "../i18n";
import {
  applyAreaOverrides,
  computeLocalSubgraph,
  type LocalGraphFilter,
} from "./graph/graphLayout";
import { GraphCanvas } from "./GraphCanvas";

interface RightInspectorProps {
  dataset: KbDataset;
  slug: string;
  routeMap: string | null;
  theme: ThemeMode;
  visualStyle: VisualStyle;
  graphSettings: GraphSettings;
  localGraphHeight: number;
  onResizeLocalGraph: (nextHeight: number) => void;
  onResetLocalGraphHeight: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onOpenGlobalGraph: () => void;
  onOpenAncestralGraph: (slug: string) => void;
  onSelectNode: (slug: string) => void;
}

export function RightInspector({
  dataset,
  slug,
  routeMap,
  theme,
  visualStyle,
  graphSettings,
  localGraphHeight,
  onResizeLocalGraph,
  onResetLocalGraphHeight,
  mobileOpen,
  onCloseMobile,
  onOpenGlobalGraph,
  onOpenAncestralGraph,
  onSelectNode,
}: RightInspectorProps) {
  const { t } = useI18n();
  const concept = dataset.concepts[slug];
  const [hops, setHops] = useState<1 | 2>(1);
  const [localFilter, setLocalFilter] = useState<LocalGraphFilter>("all");
  const [activeHeading, setActiveHeading] = useState<string>("");

  // Track active heading in viewport (including bottom-of-page fallback for final sections)
  useEffect(() => {
    if (!concept?.toc.length) {
      setActiveHeading("");
      return;
    }

    const computeActive = () => {
      const elements = concept.toc
        .map((item) => document.getElementById(item.id))
        .filter((el): el is HTMLElement => el !== null);
      if (!elements.length) return;

      const doc = document.documentElement;
      const atBottom =
        window.scrollY > 0 && window.innerHeight + window.scrollY >= doc.scrollHeight - 24;
      if (atBottom) {
        setActiveHeading(elements[elements.length - 1].id);
        return;
      }

      const topThreshold = Math.max(100, Math.round(window.innerHeight * 0.25));
      let current = elements[0].id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= topThreshold) {
          current = el.id;
        } else {
          break;
        }
      }
      setActiveHeading(current);
    };

    let rafId = 0;
    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        computeActive();
      });
    };

    computeActive();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [slug, concept?.toc]);

  // Compute 1-hop, 2-hop, or full transitive ancestral prerequisite subgraph
  const localGraph = useMemo(
    () => computeLocalSubgraph(dataset.graph.nodes, dataset.graph.edges, slug, hops, localFilter),
    [dataset.graph.nodes, dataset.graph.edges, slug, hops, localFilter]
  );

  const effectiveAreas = useMemo(
    () => applyAreaOverrides(dataset.areas, graphSettings.areaOverrides),
    [dataset.areas, graphSettings.areaOverrides]
  );

  if (!concept) return null;

  const areaColorMap = new Map(effectiveAreas.map((a) => [a.area, a.color]));

  const handleGraphSelectNode = useCallback(
    (targetSlug: string) => {
      onCloseMobile();
      onSelectNode(targetSlug);
    },
    [onCloseMobile, onSelectNode]
  );

  const handleGraphVerticalResize = (e: PointerEvent) => {
    e.preventDefault();
    const startY = e.clientY;
    const startH = localGraphHeight;
    document.body.classList.add("is-resizing-row");

    const onMove = (ev: PointerEvent) => {
      onResizeLocalGraph(startH + (ev.clientY - startY));
    };
    const onUp = () => {
      document.body.classList.remove("is-resizing-row");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const handleExpandGraph = () => {
    if (localFilter === "ancestors") {
      onOpenAncestralGraph(slug);
    } else {
      onOpenGlobalGraph();
    }
  };

  return (
    <>
      {mobileOpen && <div class="drawer-backdrop" onClick={onCloseMobile} aria-hidden="true" />}
      <aside class={`inspector-right ${mobileOpen ? "is-open" : ""}`} aria-label={t.inspector.aria}>
        <div class="inspector-mobile-head mobile-only">
          <span>{t.inspector.title}</span>
          <button
            type="button"
            class="icon-btn"
            onClick={onCloseMobile}
            aria-label={t.inspector.close}
          >
            <X size={16} />
          </button>
        </div>

        <section class="inspector-block">
          <div class="inspector-block-header">
            <span class="inspector-title">
              <Network size={14} /> {t.inspector.localGraph}
            </span>
            <button
              type="button"
              class="icon-btn-xs"
              onClick={handleExpandGraph}
              title={
                localFilter === "ancestors" ? t.inspector.expandAncestors : t.inspector.expandGlobal
              }
              aria-label={
                localFilter === "ancestors" ? t.inspector.expandAncestors : t.inspector.expandGlobal
              }
            >
              <Maximize2 size={13} />
            </button>
          </div>

          <div class="inspector-local-toolbar">
            <div class="hop-switch" role="group" aria-label={t.inspector.relationFilterAria}>
              <button
                type="button"
                class={`hop-btn ${localFilter === "all" ? "is-active" : ""}`}
                aria-pressed={localFilter === "all"}
                onClick={() => setLocalFilter("all")}
              >
                {t.inspector.filterAll}
              </button>
              <button
                type="button"
                class={`hop-btn ${localFilter === "prereqs" ? "is-active" : ""}`}
                aria-pressed={localFilter === "prereqs"}
                onClick={() => setLocalFilter("prereqs")}
              >
                {t.inspector.filterPrereqs}
              </button>
              <button
                type="button"
                class={`hop-btn ${localFilter === "ancestors" ? "is-active" : ""}`}
                aria-pressed={localFilter === "ancestors"}
                title={t.inspector.filterPathTitle}
                onClick={() => setLocalFilter("ancestors")}
              >
                {t.inspector.filterPath}
              </button>
            </div>

            {localFilter !== "ancestors" && (
              <div class="hop-switch" role="group" aria-label={t.inspector.depthAria}>
                <button
                  type="button"
                  class={`hop-btn ${hops === 1 ? "is-active" : ""}`}
                  aria-pressed={hops === 1}
                  onClick={() => setHops(1)}
                >
                  {t.inspector.hop1}
                </button>
                <button
                  type="button"
                  class={`hop-btn ${hops === 2 ? "is-active" : ""}`}
                  aria-pressed={hops === 2}
                  onClick={() => setHops(2)}
                >
                  {t.inspector.hop2}
                </button>
              </div>
            )}
          </div>

          <GraphCanvas
            nodes={localGraph.nodes}
            edges={localGraph.edges}
            areas={dataset.areas}
            activeSlug={slug}
            theme={theme}
            visualStyle={visualStyle}
            settings={graphSettings}
            compact
            autoFitKey={`${slug}:${hops}:${localFilter}`}
            emptyHint={
              localFilter === "ancestors" && localGraph.edges.length === 0
                ? t.inspector.noAncestorPath
                : localFilter === "prereqs" && localGraph.edges.length === 0
                  ? t.inspector.noPrereqLinks
                  : undefined
            }
            onSelectNode={handleGraphSelectNode}
          />
          <div
            class="graph-vertical-resizer"
            role="separator"
            aria-orientation="horizontal"
            aria-label={t.inspector.resizeGraphAria}
            title={t.inspector.resizeGraphTitle}
            onPointerDown={handleGraphVerticalResize}
            onDblClick={onResetLocalGraphHeight}
          />
        </section>

        {concept.toc.length > 0 && (
          <section class="inspector-block">
            <div class="inspector-block-header">
              <span class="inspector-title">{t.inspector.onThisPage}</span>
            </div>
            <ul class="toc-list">
              {concept.toc.map((heading) => (
                <li key={heading.id} class={`toc-item level-${heading.level}`}>
                  <a
                    href={buildNoteHash(slug, routeMap, heading.id)}
                    class={activeHeading === heading.id ? "is-active" : ""}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveHeading(heading.id);
                      document.getElementById(heading.id)?.scrollIntoView({ behavior: "smooth" });
                      onCloseMobile();
                    }}
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section class="inspector-block">
          <div class="inspector-block-header">
            <span class="inspector-title">{t.inspector.backlinks(concept.backlinks.length)}</span>
          </div>
          {concept.backlinks.length === 0 ? (
            <p class="inspector-empty">{t.inspector.noBacklinks}</p>
          ) : (
            <ul class="backlinks-list">
              {concept.backlinks.map((b) => (
                <li key={b.slug}>
                  <a
                    href={buildNoteHash(b.slug, routeMap)}
                    class="backlink-item"
                    data-slug={b.slug}
                    onClick={onCloseMobile}
                  >
                    <span
                      class="area-dot"
                      style={{ backgroundColor: areaColorMap.get(b.area) || "#94a3b8" }}
                    />
                    <span class="backlink-title">{b.title}</span>
                    <span class={`rel-badge rel-${b.relation}`}>
                      {b.relation === "prerequisite"
                        ? t.inspector.usesAsPrereq
                        : t.inspector.mentions}
                    </span>
                    <ArrowUpRight size={12} class="backlink-arrow" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      </aside>
    </>
  );
}
