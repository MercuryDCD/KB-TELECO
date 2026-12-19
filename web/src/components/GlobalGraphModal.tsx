import { useCallback, useEffect, useMemo, useRef, useState } from "preact/hooks";
import { Filter, GitBranch, Pin, RotateCcw, Search, Settings2, X } from "lucide-preact";
import type { KbDataset, ThemeMode, VisualStyle } from "../types";
import type { GraphGroupingMode, GraphSettings } from "../store/useGraphSettings";
import { useI18n } from "../i18n";
import {
  applyAreaOverrides,
  buildSegmentationCommunities,
  computeAncestralPrereqSubgraph,
  getNodeCommunityIds,
  matchesGraphQuery,
  resolveNodeGroupMatch,
  type GraphQueryContext,
} from "./graph/graphLayout";
import type { GraphHighlightFocus } from "./graph/graphDraw";
import { GraphCanvas } from "./GraphCanvas";
import { GraphSettingsPanel } from "./GraphSettingsPanel";

type CommunityFocus = { kind: "community" | "group"; id: string };

interface GlobalGraphModalProps {
  open: boolean;
  dataset: KbDataset;
  activeSlug: string | null;
  ancestralTargetSlug: string | null;
  onClearAncestralTarget: () => void;
  theme: ThemeMode;
  visualStyle: VisualStyle;
  graphSettings: GraphSettings;
  onUpdateGraphSettings: (patch: Partial<GraphSettings>) => void;
  onResetGraphSettings: () => void;
  onClose: () => void;
  onSelectNode: (slug: string) => void;
}

export function GlobalGraphModal({
  open,
  dataset,
  activeSlug,
  ancestralTargetSlug,
  onClearAncestralTarget,
  theme,
  visualStyle,
  graphSettings,
  onUpdateGraphSettings,
  onResetGraphSettings,
  onClose,
  onSelectNode,
}: GlobalGraphModalProps) {
  const { t } = useI18n();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const positionCacheRef = useRef<Map<string, { x: number; y: number }>>(new Map());
  const [query, setQuery] = useState("");
  const [isolateSearch, setIsolateSearch] = useState(false);
  const [enabledAreas, setEnabledAreas] = useState<Record<string, boolean>>({});
  const [hoveredCommunity, setHoveredCommunity] = useState<CommunityFocus | null>(null);
  const [pinnedCommunity, setPinnedCommunity] = useState<CommunityFocus | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  const groupingModes = useMemo<
    Array<{ value: GraphGroupingMode; label: string; title: string }>
  >(
    () => [
      { value: "area", label: t.graph.modeArea, title: t.graph.modeAreaTitle },
      { value: "subject", label: t.graph.modeSubject, title: t.graph.modeSubjectTitle },
      { value: "status", label: t.graph.modeStatus, title: t.graph.modeStatusTitle },
    ],
    [t]
  );

  const effectiveAreas = useMemo(
    () => applyAreaOverrides(dataset.areas, graphSettings.areaOverrides),
    [dataset.areas, graphSettings.areaOverrides]
  );

  const queryContext = useMemo<GraphQueryContext>(() => {
    const areaLabels: Record<string, string> = {};
    for (const a of effectiveAreas) areaLabels[a.area] = a.label;
    return {
      concepts: dataset.concepts,
      maps: dataset.maps,
      areaLabels,
    };
  }, [dataset.concepts, dataset.maps, effectiveAreas]);

  const communities = useMemo(
    () =>
      buildSegmentationCommunities({
        mode: graphSettings.groupingMode,
        areas: dataset.areas,
        maps: dataset.maps,
        mapOrder: dataset.mapOrder,
        nodes: dataset.graph.nodes,
        areaOverrides: graphSettings.areaOverrides,
      }),
    [
      graphSettings.groupingMode,
      dataset.areas,
      dataset.maps,
      dataset.mapOrder,
      dataset.graph.nodes,
      graphSettings.areaOverrides,
    ]
  );

  const activeGroupRules = useMemo(
    () => graphSettings.groups.filter((g) => g.enabled && g.query.trim().length > 0),
    [graphSettings.groups]
  );

  useEffect(() => {
    if (!pinnedCommunity) return;
    if (pinnedCommunity.kind === "community") {
      if (!communities.some((c) => c.area === pinnedCommunity.id)) {
        setPinnedCommunity(null);
      }
    } else if (!activeGroupRules.some((g) => g.id === pinnedCommunity.id)) {
      setPinnedCommunity(null);
    }
  }, [communities, activeGroupRules, pinnedCommunity]);

  useEffect(() => {
    const init: Record<string, boolean> = {};
    for (const a of dataset.areas) init[a.area] = true;
    setEnabledAreas(init);
  }, [dataset.areas]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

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

  const ancestralSubgraph = useMemo(() => {
    if (!ancestralTargetSlug || !dataset.concepts[ancestralTargetSlug]) return null;
    return computeAncestralPrereqSubgraph(
      dataset.graph.nodes,
      dataset.graph.edges,
      ancestralTargetSlug
    );
  }, [ancestralTargetSlug, dataset.concepts, dataset.graph.nodes, dataset.graph.edges]);

  const searchMatchedSlugs = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return null;
    const matched = new Set<string>();
    for (const n of dataset.graph.nodes) {
      if (matchesGraphQuery(n, trimmed, queryContext)) {
        matched.add(n.slug);
      }
    }
    return matched;
  }, [dataset.graph.nodes, query, queryContext]);

  const filtered = useMemo(() => {
    if (ancestralSubgraph) {
      const baseNodes =
        isolateSearch && searchMatchedSlugs
          ? ancestralSubgraph.nodes.filter((n) => searchMatchedSlugs.has(n.slug))
          : ancestralSubgraph.nodes;
      const baseSet = new Set(baseNodes.map((n) => n.slug));
      return {
        nodes: baseNodes,
        edges: ancestralSubgraph.edges.filter((e) => baseSet.has(e.source) && baseSet.has(e.target)),
      };
    }

    const areaFilteredNodes = dataset.graph.nodes.filter((n) => {
      const nodeAreas = n.areas?.length ? n.areas : [n.area];
      return nodeAreas.some((a) => enabledAreas[a] !== false);
    });

    const baseNodes =
      isolateSearch && searchMatchedSlugs
        ? areaFilteredNodes.filter((n) => searchMatchedSlugs.has(n.slug))
        : areaFilteredNodes;

    const baseSet = new Set(baseNodes.map((n) => n.slug));
    const visibleEdges = dataset.graph.edges.filter((e) => {
      if (!graphSettings.showGeneralLinks && e.type === "link") return false;
      return baseSet.has(e.source) && baseSet.has(e.target);
    });

    if (graphSettings.showOrphans || (isolateSearch && searchMatchedSlugs)) {
      return { nodes: baseNodes, edges: visibleEdges };
    }

    const connected = new Set<string>();
    for (const e of visibleEdges) {
      connected.add(e.source);
      connected.add(e.target);
    }
    return {
      nodes: baseNodes.filter((n) => connected.has(n.slug)),
      edges: visibleEdges,
    };
  }, [
    ancestralSubgraph,
    dataset.graph.nodes,
    dataset.graph.edges,
    enabledAreas,
    isolateSearch,
    searchMatchedSlugs,
    graphSettings.showGeneralLinks,
    graphSettings.showOrphans,
  ]);

  const visibleSearchMatchCount = useMemo(() => {
    if (!searchMatchedSlugs) return 0;
    let count = 0;
    for (const n of filtered.nodes) {
      if (searchMatchedSlugs.has(n.slug)) count++;
    }
    return count;
  }, [filtered.nodes, searchMatchedSlugs]);

  const activeCommunityFocus = hoveredCommunity ?? pinnedCommunity;

  const highlightFocus = useMemo<GraphHighlightFocus | null>(() => {
    let communitySlugs: Set<string> | null = null;
    if (activeCommunityFocus) {
      communitySlugs = new Set<string>();
      for (const n of filtered.nodes) {
        if (activeCommunityFocus.kind === "community") {
          if (getNodeCommunityIds(n, graphSettings.groupingMode).includes(activeCommunityFocus.id)) {
            communitySlugs.add(n.slug);
          }
        } else {
          const matchedRule = resolveNodeGroupMatch(n, graphSettings.groups, queryContext);
          if (matchedRule?.id === activeCommunityFocus.id) {
            communitySlugs.add(n.slug);
          }
        }
      }
    }

    const activeSearchSlugs = !isolateSearch ? searchMatchedSlugs : null;

    if (communitySlugs && activeSearchSlugs) {
      const combined = new Set<string>();
      for (const s of communitySlugs) {
        if (activeSearchSlugs.has(s)) combined.add(s);
      }
      return {
        primarySlugs: combined,
        includeConnectedEdges: true,
        communityId: activeCommunityFocus?.kind === "community" ? activeCommunityFocus.id : undefined,
      };
    }

    if (communitySlugs) {
      return {
        primarySlugs: communitySlugs,
        includeConnectedEdges: true,
        communityId: activeCommunityFocus?.kind === "community" ? activeCommunityFocus.id : undefined,
      };
    }

    if (activeSearchSlugs) {
      return {
        primarySlugs: activeSearchSlugs,
        includeConnectedEdges: false,
      };
    }

    return null;
  }, [
    activeCommunityFocus,
    filtered.nodes,
    graphSettings.groupingMode,
    graphSettings.groups,
    queryContext,
    isolateSearch,
    searchMatchedSlugs,
  ]);

  const toggleArea = useCallback((area: string) => {
    setEnabledAreas((prev) => ({ ...prev, [area]: !(prev[area] ?? true) }));
  }, []);

  const togglePinCommunity = useCallback((target: CommunityFocus) => {
    setPinnedCommunity((prev) =>
      prev && prev.kind === target.kind && prev.id === target.id ? null : target
    );
  }, []);

  const handleSelectNode = useCallback(
    (targetSlug: string) => {
      dialogRef.current?.close();
      onSelectNode(targetSlug);
    },
    [onSelectNode]
  );

  const firstAreaId = dataset.areas[0]?.area || "area";
  const firstMapSlug = dataset.mapOrder[0] || "map";
  const groupQueryPlaceholder = `status:seed, area:${firstAreaId}, map:${firstMapSlug}`;

  const ancestralTargetConcept = ancestralTargetSlug
    ? dataset.concepts[ancestralTargetSlug]
    : null;

  return (
    <dialog
      ref={dialogRef}
      class="graph-modal"
      closedby="any"
      aria-labelledby="global-graph-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = "";
        onClose();
      }}
    >
      <div class="graph-modal-shell">
        <header class="graph-modal-header">
          <div class="graph-modal-toolbar">
            <div class="graph-modal-title-wrap">
              <h1 id="global-graph-title">{t.graph.globalTitle}</h1>
              <span class="badge-muted">
                {t.graph.stats(filtered.nodes.length, filtered.edges.length)}
                {searchMatchedSlugs && !isolateSearch
                  ? t.graph.matches(visibleSearchMatchCount)
                  : ""}
              </span>
            </div>

            <div class="graph-modal-controls">
              <div class="graph-search-wrap">
                <label class="graph-search-box">
                  <Search size={14} />
                  <input
                    type="search"
                    placeholder={t.graph.searchPlaceholder}
                    value={query}
                    onInput={(e) => setQuery((e.target as HTMLInputElement).value)}
                  />
                </label>
                <button
                  type="button"
                  class={`graph-isolate-btn ${isolateSearch ? "is-active" : ""}`}
                  onClick={() => setIsolateSearch((v) => !v)}
                  aria-pressed={isolateSearch}
                  title={
                    isolateSearch ? t.graph.isolateActiveTitle : t.graph.isolateInactiveTitle
                  }
                >
                  <Filter size={12} />
                  <span>{t.graph.isolate}</span>
                </button>
              </div>

              <div class="graph-mode-actions">
                <div
                  class="graph-segmented-group graph-mode-switch"
                  role="group"
                  aria-label={t.graph.segmentationAria}
                >
                  {groupingModes.map((m) => (
                    <button
                      key={m.value}
                      type="button"
                      title={m.title}
                      class={`graph-seg-btn ${
                        graphSettings.groupingMode === m.value ? "is-active" : ""
                      }`}
                      onClick={() => {
                        setPinnedCommunity(null);
                        onUpdateGraphSettings({ groupingMode: m.value });
                      }}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <div class="graph-modal-actions">
                  <button
                    type="button"
                    class={`action-btn ${settingsOpen ? "is-active" : ""}`}
                    onClick={() => setSettingsOpen((v) => !v)}
                    aria-expanded={settingsOpen}
                    title={t.graph.settingsTitle}
                  >
                    <Settings2 size={15} />
                    <span class="hide-sm">{t.graph.settings}</span>
                  </button>

                  <button
                    type="button"
                    class="icon-btn"
                    onClick={() => setResetSignal((s) => s + 1)}
                    title={t.graph.resetLayout}
                    aria-label={t.graph.resetLayoutAria}
                  >
                    <RotateCcw size={15} />
                  </button>

                  <button
                    type="button"
                    class="icon-btn"
                    onClick={() => dialogRef.current?.close()}
                    aria-label={t.graph.closeGlobalAria}
                    title={t.graph.closeEsc}
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {ancestralTargetConcept && ancestralSubgraph && (
            <div class="graph-ancestral-banner">
              <span class="graph-ancestral-label">
                <GitBranch size={13} />
                {t.graph.ancestralBanner(
                  ancestralTargetConcept.title,
                  ancestralSubgraph.nodes.length
                )}
              </span>
              <button
                type="button"
                class="graph-ancestral-clear"
                onClick={onClearAncestralTarget}
              >
                {t.graph.showFullGraph}
              </button>
            </div>
          )}

          <div class="graph-area-toggles" aria-label={t.graph.highlightAreaAria}>
            {communities.map((c) => {
              const isAreaHidden =
                graphSettings.groupingMode === "area" && enabledAreas[c.area] === false;
              if (isAreaHidden) return null;
              const isPinned =
                pinnedCommunity?.kind === "community" && pinnedCommunity.id === c.area;
              const isHovered =
                hoveredCommunity?.kind === "community" && hoveredCommunity.id === c.area;
              const isDimmed = Boolean(activeCommunityFocus) && !isPinned && !isHovered;

              return (
                <button
                  key={c.area}
                  type="button"
                  class={`area-filter-pill ${!isDimmed ? "is-active" : ""} ${
                    isPinned ? "is-pinned" : ""
                  }`}
                  aria-pressed={isPinned}
                  title={t.graph.communityHoverTitle(c.label)}
                  onMouseEnter={() => setHoveredCommunity({ kind: "community", id: c.area })}
                  onMouseLeave={() => setHoveredCommunity(null)}
                  onFocus={() => setHoveredCommunity({ kind: "community", id: c.area })}
                  onBlur={() => setHoveredCommunity(null)}
                  onClick={() => togglePinCommunity({ kind: "community", id: c.area })}
                >
                  <span class="area-dot" style={{ backgroundColor: c.color }} />
                  <span>{c.label}</span>
                  {isPinned && <Pin size={10} class="pill-pin-icon" />}
                </button>
              );
            })}

            {activeGroupRules.map((g) => {
              const isPinned = pinnedCommunity?.kind === "group" && pinnedCommunity.id === g.id;
              const isHovered =
                hoveredCommunity?.kind === "group" && hoveredCommunity.id === g.id;
              const isDimmed = Boolean(activeCommunityFocus) && !isPinned && !isHovered;

              return (
                <button
                  key={g.id}
                  type="button"
                  class={`area-filter-pill is-group-pill ${!isDimmed ? "is-active" : ""} ${
                    isPinned ? "is-pinned" : ""
                  }`}
                  aria-pressed={isPinned}
                  title={t.graph.groupRuleHoverTitle(g.query)}
                  onMouseEnter={() => setHoveredCommunity({ kind: "group", id: g.id })}
                  onMouseLeave={() => setHoveredCommunity(null)}
                  onFocus={() => setHoveredCommunity({ kind: "group", id: g.id })}
                  onBlur={() => setHoveredCommunity(null)}
                  onClick={() => togglePinCommunity({ kind: "group", id: g.id })}
                >
                  <span class="area-dot is-square" style={{ backgroundColor: g.color }} />
                  <span>{g.query}</span>
                  {isPinned && <Pin size={10} class="pill-pin-icon" />}
                </button>
              );
            })}
          </div>
        </header>

        <div class="graph-modal-body">
          {open && (
            <GraphCanvas
              nodes={filtered.nodes}
              edges={filtered.edges}
              areas={dataset.areas}
              communities={communities}
              groupingMode={graphSettings.groupingMode}
              queryContext={queryContext}
              highlightFocus={highlightFocus}
              activeSlug={ancestralTargetSlug || activeSlug}
              theme={theme}
              visualStyle={visualStyle}
              settings={graphSettings}
              positionCache={positionCacheRef.current}
              resetSignal={resetSignal}
              autoFitKey={ancestralTargetSlug ? `anc:${ancestralTargetSlug}` : "global"}
              onSelectNode={handleSelectNode}
            />
          )}

          <GraphSettingsPanel
            open={settingsOpen}
            settings={graphSettings}
            areas={dataset.areas}
            communities={communities}
            nodes={filtered.nodes}
            queryContext={queryContext}
            enabledAreas={enabledAreas}
            groupQueryPlaceholder={groupQueryPlaceholder}
            onToggleArea={toggleArea}
            onUpdate={onUpdateGraphSettings}
            onReset={onResetGraphSettings}
            onClose={() => setSettingsOpen(false)}
          />

          <div class="graph-legend" aria-label={t.graph.legendAria}>
            <span class="legend-item">
              <span class="legend-line solid" /> {t.graph.legendPrereq}
            </span>
            <span class="legend-item">
              <span class="legend-line dashed" /> {t.graph.legendLink}
            </span>
          </div>
        </div>
      </div>
    </dialog>
  );
}
