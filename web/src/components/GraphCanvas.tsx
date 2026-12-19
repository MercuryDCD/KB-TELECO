import { useEffect, useMemo, useRef } from "preact/hooks";
import {
  forceCenter,
  forceCollide,
  forceLink,
  forceManyBody,
  forceRadial,
  forceSimulation,
  forceX,
  forceY,
  type Simulation,
} from "d3-force";
import { LocateFixed, Maximize2, Minus, Plus } from "lucide-preact";
import type { AreaGroup, GraphEdge, GraphNode, ThemeMode, VisualStyle } from "../types";
import {
  DEFAULT_GRAPH_SETTINGS,
  type GraphGroupingMode,
  type GraphSettings,
} from "../store/useGraphSettings";
import {
  applyAreaOverrides,
  computeAreaAnchors,
  computeEgocentricGraphInfo,
  computeFitTransform,
  computeLinkDistance,
  computeLinkStrength,
  computeNodeTargetAnchor,
  computeSubareaOffsets,
  createClusterReturnForce,
  getEgocentricRingRadius,
  reconcileSimNodes,
  seedEgocentricNodes,
  stepTransformLerp,
  zoomTransformAround,
  type EffectiveAreaGroup,
  type EgocentricGraphInfo,
  type GraphQueryContext,
  type GraphTransform,
  type SimLink,
  type SimNode,
} from "./graph/graphLayout";
import {
  drawGraphFrame,
  type GraphHighlightFocus,
  type HullGeometryCache,
  type LabelVisualState,
} from "./graph/graphDraw";

interface GraphCanvasProps {
  nodes: GraphNode[];
  edges: GraphEdge[];
  areas: AreaGroup[];
  communities?: EffectiveAreaGroup[];
  groupingMode?: GraphGroupingMode;
  queryContext?: GraphQueryContext;
  highlightFocus?: GraphHighlightFocus | null;
  activeSlug?: string | null;
  theme: ThemeMode;
  visualStyle?: VisualStyle;
  compact?: boolean;
  settings?: GraphSettings;
  positionCache?: Map<string, { x: number; y: number }>;
  onSelectNode: (slug: string) => void;
  resetSignal?: number;
  autoFitKey?: string | number;
  emptyHint?: string;
}

interface EngineState {
  simulation: Simulation<SimNode, SimLink>;
  simNodes: SimNode[];
  simLinks: SimLink[];
  neighbors: Map<string, Set<string>>;
  nodeBySlug: Map<string, SimNode>;
  transform: GraphTransform;
  targetTransform: GraphTransform;
  cameraAnimating: boolean;
  hasUserPanned: boolean;
  width: number;
  height: number;
  dpr: number;
  hoveredSlug: string | null;
  draggedNode: SimNode | null;
  isPanning: boolean;
  scheduleDraw: () => void;
  fitToView: (animate?: boolean) => void;
  zoomBy: (factor: number) => void;
  nodeRadius: (n: SimNode) => number;
}

const MIN_ZOOM = 0.25;
const MAX_ZOOM = 3.4;

function clampZoom(k: number): number {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, k));
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function GraphCanvas({
  nodes,
  edges,
  areas,
  communities,
  groupingMode,
  queryContext,
  highlightFocus = null,
  activeSlug = null,
  theme,
  visualStyle = "tactile",
  compact = false,
  settings = DEFAULT_GRAPH_SETTINGS,
  positionCache,
  onSelectNode,
  resetSignal = 0,
  autoFitKey,
  emptyHint,
}: GraphCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const onSelectNodeRef = useRef(onSelectNode);
  onSelectNodeRef.current = onSelectNode;

  const themeRef = useRef(theme);
  themeRef.current = theme;

  const activeSlugRef = useRef(activeSlug);
  activeSlugRef.current = activeSlug;

  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  const effectiveGroupingMode: GraphGroupingMode = compact
    ? "area"
    : groupingMode ?? settings.groupingMode ?? "area";
  const groupingModeRef = useRef<GraphGroupingMode>(effectiveGroupingMode);
  groupingModeRef.current = effectiveGroupingMode;

  const queryContextRef = useRef<GraphQueryContext | undefined>(queryContext);
  queryContextRef.current = queryContext;

  const highlightFocusRef = useRef<GraphHighlightFocus | null>(highlightFocus);
  highlightFocusRef.current = highlightFocus;

  const effectiveAreas = useMemo(
    () => communities ?? applyAreaOverrides(areas, settings.areaOverrides),
    [communities, areas, settings.areaOverrides]
  );
  const effectiveAreasRef = useRef(effectiveAreas);
  effectiveAreasRef.current = effectiveAreas;

  const nodesRef = useRef(nodes);
  nodesRef.current = nodes;

  const edgesRef = useRef(edges);
  edgesRef.current = edges;

  const areasKey = useMemo(() => areas.map((a) => a.area).join("|"), [areas]);

  const internalPosCacheRef = useRef<Map<string, { x: number; y: number }>>(new Map());
  const posCacheRef = positionCache ?? internalPosCacheRef.current;

  const hullLabelCacheRef = useRef<Map<string, { x: number; y: number }>>(new Map());
  const hullGeometryCacheRef = useRef<HullGeometryCache>({
    key: "",
    nodeSnapshot: new Map(),
    hulls: [],
  });
  const labelStateCacheRef = useRef<Map<string, LabelVisualState>>(new Map());
  const areaAnchorsRef = useRef<Map<string, { x: number; y: number }>>(new Map());
  const subareaOffsetsRef = useRef<Map<string, { x: number; y: number }>>(new Map());
  const egoInfoRef = useRef<EgocentricGraphInfo | null>(null);

  const engineRef = useRef<EngineState | null>(null);
  const isInitialTopologyRef = useRef(true);
  const skipNextForceEffectRef = useRef(true);
  const prevGroupingModeRef = useRef<GraphGroupingMode>(effectiveGroupingMode);
  const prevAreaSpreadRef = useRef(settings.areaSpread);
  const lastResetSignalRef = useRef(resetSignal);
  const lastActiveSlugRef = useRef<string | null>(activeSlug);
  const lastAutoFitKeyRef = useRef<string | number | undefined>(autoFitKey);
  const lastGlobalTopoRef = useRef<{
    nodes: GraphNode[];
    edges: GraphEdge[];
    areasKey: string;
    compact: boolean;
    resetSignal: number;
  } | null>(null);

  // 1. Canvas, simulation, camera & input lifecycle (persists across filter/data updates)
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = container.clientWidth || 300;
    let height = container.clientHeight || (compact ? 240 : 600);
    let dpr = window.devicePixelRatio || 1;

    const resize = () => {
      width = container.clientWidth || 300;
      height = container.clientHeight || (compact ? 240 : 600);
      dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    resize();

    const sInit = settingsRef.current;
    const baseDist = compact ? sInit.linkDistance * 0.72 : sInit.linkDistance;
    const repel = compact ? sInit.repelStrength * 0.52 : sInit.repelStrength;
    const collideR = compact ? Math.max(18, sInit.collideRadius * 0.9) : sInit.collideRadius;

    const nodeRadius = (n: SimNode) => {
      const scale = settingsRef.current.nodeSizeScale;
      const base = (compact ? 5.2 : 6.2) * scale;
      const boost = Math.min(n.degree * 0.6 * scale, 5.5 * scale);
      return n.slug === activeSlugRef.current ? base + boost + 2 : base + boost;
    };

    const simulation: Simulation<SimNode, SimLink> = forceSimulation<SimNode>([])
      .velocityDecay(compact ? 0.54 : 0.58)
      .force(
        "link",
        forceLink<SimNode, SimLink>([])
          .id((d) => d.slug)
          .distance((l) =>
            computeLinkDistance(
              l.source as SimNode,
              l.target as SimNode,
              baseDist,
              compact,
              groupingModeRef.current
            )
          )
          .strength((l) =>
            computeLinkStrength(
              l.source as SimNode,
              l.target as SimNode,
              l.type,
              sInit.linkStrength,
              compact,
              groupingModeRef.current
            )
          )
      )
      .force(
        "charge",
        compact
          ? forceManyBody<SimNode>().strength(-repel)
          : forceManyBody<SimNode>()
              .strength((d) => -repel * (0.85 + Math.min(d.degree, 12) * 0.035))
              .distanceMin(18)
              .distanceMax(Math.max(420, sInit.areaSpread * 2.8))
      )
      .force(
        "collide",
        compact
          ? forceCollide<SimNode>().radius(collideR)
          : forceCollide<SimNode>()
              .radius((d) => Math.max(collideR, nodeRadius(d) + 14))
              .strength(0.65)
              .iterations(2)
      )
      .stop();

    if (compact) {
      simulation
        .force(
          "egoActiveX",
          forceX<SimNode>(0).strength((d) => (d.slug === activeSlugRef.current ? 0.92 : 0))
        )
        .force(
          "egoActiveY",
          forceY<SimNode>(0).strength((d) => (d.slug === activeSlugRef.current ? 0.92 : 0))
        )
        .force(
          "egoRadial",
          forceRadial<SimNode>(
            (d) =>
              getEgocentricRingRadius(
                egoInfoRef.current?.hopBySlug.get(d.slug) ?? 1,
                egoInfoRef.current?.hopCounts.get(1) ?? 4,
                settingsRef.current.linkDistance
              ),
            0,
            0
          ).strength((d) => (d.slug === activeSlugRef.current ? 0.95 : 0.78))
        );
    } else {
      simulation
        .force("center", forceCenter(0, 0))
        .force("centerX", forceX<SimNode>(0).strength(sInit.centerStrength))
        .force("centerY", forceY<SimNode>(0).strength(sInit.centerStrength))
        .force(
          "clusterReturn",
          createClusterReturnForce(
            (d) =>
              computeNodeTargetAnchor(
                d,
                areaAnchorsRef.current,
                groupingModeRef.current,
                subareaOffsetsRef.current
              ),
            () => settingsRef.current.areaClusterStrength
          )
        );
    }

    const defaultTransform: GraphTransform = {
      x: width / 2,
      y: height / 2,
      k: compact ? 0.85 : 0.96,
    };

    let rafId = 0;
    let disposed = false;

    const renderFrame = () => {
      rafId = 0;
      if (disposed) return;

      const reduced = prefersReducedMotion();
      if (engine.cameraAnimating) {
        if (reduced) {
          engine.transform = { ...engine.targetTransform };
          engine.cameraAnimating = false;
        } else {
          const { next, done } = stepTransformLerp(
            engine.transform,
            engine.targetTransform,
            0.24
          );
          engine.transform = next;
          engine.cameraAnimating = !done;
        }
      }

      for (const n of engine.simNodes) {
        if (n.x !== undefined && n.y !== undefined) {
          posCacheRef.set(n.slug, { x: n.x, y: n.y });
        }
      }

      const currentAreas = effectiveAreasRef.current;
      const areaColor = new Map(currentAreas.map((a) => [a.area, a.color]));
      const hasAnimatingLabels = drawGraphFrame({
        ctx,
        width: engine.width,
        height: engine.height,
        dpr: engine.dpr,
        transform: engine.transform,
        simNodes: engine.simNodes,
        simLinks: engine.simLinks,
        areas: currentAreas,
        areaColor,
        neighbors: engine.neighbors,
        hoveredSlug: engine.hoveredSlug,
        activeSlug: activeSlugRef.current,
        compact,
        isDark: themeRef.current === "dark",
        settings: settingsRef.current,
        nodeRadius,
        groupingMode: groupingModeRef.current,
        queryContext: queryContextRef.current,
        highlightFocus: highlightFocusRef.current,
        hullLabelCache: hullLabelCacheRef.current,
        hullGeometryCache: hullGeometryCacheRef.current,
        labelStateCache: labelStateCacheRef.current,
        localRoles: compact ? egoInfoRef.current?.roleBySlug : undefined,
        reducedMotion: reduced,
      });

      if (engine.cameraAnimating || hasAnimatingLabels) {
        scheduleDraw();
      }
    };

    const scheduleDraw = () => {
      if (disposed || rafId !== 0) return;
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const fitToView = (animate = true) => {
      const target = computeFitTransform(
        engine.simNodes.map((n) => ({
          x: n.x,
          y: n.y,
          r: nodeRadius(n) + (compact ? 14 : 0),
        })),
        engine.width,
        engine.height,
        {
          padding: compact ? 38 : 54,
          minScale: MIN_ZOOM,
          maxScale: compact ? 1.32 : 1.55,
          defaultScale: compact ? 0.88 : 0.96,
        }
      );
      if (compact) {
        // Reserve breathing room above the bottom micro-legend
        target.y -= 8;
      }
      engine.targetTransform = target;
      engine.hasUserPanned = false;
      if (animate && !prefersReducedMotion()) {
        engine.cameraAnimating = true;
      } else {
        engine.transform = { ...target };
        engine.cameraAnimating = false;
      }
      scheduleDraw();
    };

    const zoomBy = (factor: number) => {
      const base = engine.cameraAnimating ? engine.targetTransform : engine.transform;
      const nextK = clampZoom(base.k * factor);
      engine.targetTransform = zoomTransformAround(
        base,
        engine.width / 2,
        engine.height / 2,
        nextK
      );
      engine.hasUserPanned = true;
      engine.cameraAnimating = !prefersReducedMotion();
      if (!engine.cameraAnimating) {
        engine.transform = { ...engine.targetTransform };
      }
      scheduleDraw();
    };

    const engine: EngineState = {
      simulation,
      simNodes: [],
      simLinks: [],
      neighbors: new Map(),
      nodeBySlug: new Map(),
      transform: { ...defaultTransform },
      targetTransform: { ...defaultTransform },
      cameraAnimating: false,
      hasUserPanned: false,
      width,
      height,
      dpr,
      hoveredSlug: null,
      draggedNode: null,
      isPanning: false,
      scheduleDraw,
      fitToView,
      zoomBy,
      nodeRadius,
    };

    engineRef.current = engine;
    isInitialTopologyRef.current = true;
    skipNextForceEffectRef.current = true;

    const toWorld = (sx: number, sy: number) => ({
      x: (sx - engine.transform.x) / engine.transform.k,
      y: (sy - engine.transform.y) / engine.transform.k,
    });

    const findNodeAt = (sx: number, sy: number): SimNode | null => {
      const w = toWorld(sx, sy);
      for (let i = engine.simNodes.length - 1; i >= 0; i--) {
        const n = engine.simNodes[i];
        const r = nodeRadius(n) + 5 / engine.transform.k;
        const dx = (n.x || 0) - w.x;
        const dy = (n.y || 0) - w.y;
        if (dx * dx + dy * dy <= r * r) return n;
      }
      return null;
    };

    let pointerDownPos = { x: 0, y: 0 };
    let lastPanPos = { x: 0, y: 0 };
    let movedSinceDown = false;

    simulation.on("tick", scheduleDraw);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;

      if (engine.draggedNode) {
        movedSinceDown = true;
        const w = toWorld(sx, sy);
        engine.draggedNode.fx = w.x;
        engine.draggedNode.fy = w.y;
        simulation.alphaTarget(0.06).restart();
        scheduleDraw();
        return;
      }

      if (engine.isPanning) {
        if (Math.hypot(sx - pointerDownPos.x, sy - pointerDownPos.y) > 3) {
          movedSinceDown = true;
          engine.hasUserPanned = true;
        }
        const dx = sx - lastPanPos.x;
        const dy = sy - lastPanPos.y;
        engine.transform.x += dx;
        engine.transform.y += dy;
        engine.targetTransform = { ...engine.transform };
        engine.cameraAnimating = false;
        lastPanPos = { x: sx, y: sy };
        scheduleDraw();
        return;
      }

      const hit = findNodeAt(sx, sy);
      const nextHover = hit ? hit.slug : null;
      if (nextHover !== engine.hoveredSlug) {
        engine.hoveredSlug = nextHover;
        canvas.style.cursor = hit ? "pointer" : "grab";
        scheduleDraw();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      pointerDownPos = { x: sx, y: sy };
      lastPanPos = { x: sx, y: sy };
      movedSinceDown = false;

      const hit = findNodeAt(sx, sy);
      if (hit) {
        engine.draggedNode = hit;
        hit.fx = hit.x;
        hit.fy = hit.y;
        canvas.setPointerCapture(e.pointerId);
      } else {
        engine.isPanning = true;
        canvas.style.cursor = "grabbing";
        canvas.setPointerCapture(e.pointerId);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;

      if (engine.draggedNode) {
        const clicked = !movedSinceDown ? engine.draggedNode : null;
        engine.draggedNode.fx = null;
        engine.draggedNode.fy = null;
        engine.draggedNode = null;
        if (movedSinceDown) {
          simulation.alpha(Math.max(simulation.alpha(), 0.28)).alphaTarget(0).restart();
        } else {
          simulation.alphaTarget(0);
        }
        if (clicked) {
          onSelectNodeRef.current(clicked.slug);
        }
      } else if (engine.isPanning) {
        engine.isPanning = false;
        canvas.style.cursor = findNodeAt(sx, sy) ? "pointer" : "grab";
      }

      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };

    const onDoubleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      if (!findNodeAt(sx, sy)) {
        fitToView(true);
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const base = engine.cameraAnimating ? engine.targetTransform : engine.transform;
      const zoomFactor = Math.exp(-e.deltaY * 0.0014);
      const nextK = clampZoom(base.k * zoomFactor);
      engine.targetTransform = zoomTransformAround(base, sx, sy, nextK);
      engine.hasUserPanned = true;
      if (prefersReducedMotion()) {
        engine.transform = { ...engine.targetTransform };
        engine.cameraAnimating = false;
      } else {
        engine.cameraAnimating = true;
      }
      scheduleDraw();
    };

    const ro = new ResizeObserver(() => {
      const prevW = engine.width;
      const prevH = engine.height;
      resize();
      engine.width = width;
      engine.height = height;
      engine.dpr = dpr;
      if (!engine.hasUserPanned) {
        fitToView(false);
      } else {
        const dx = (width - prevW) / 2;
        const dy = (height - prevH) / 2;
        engine.transform.x += dx;
        engine.transform.y += dy;
        engine.targetTransform.x += dx;
        engine.targetTransform.y += dy;
        scheduleDraw();
      }
    });
    ro.observe(container);

    canvas.style.cursor = "grab";
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("dblclick", onDoubleClick);
    canvas.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      disposed = true;
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      simulation.stop();
      engineRef.current = null;
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("dblclick", onDoubleClick);
      canvas.removeEventListener("wheel", onWheel);
    };
  }, [compact]);

  // 2. Non-destructive topology updates + pre-warming (and egocentric local layout)
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;

    const isEgoMode = Boolean(compact && activeSlug);
    if (!isEgoMode) {
      const prev = lastGlobalTopoRef.current;
      if (
        prev &&
        prev.nodes === nodes &&
        prev.edges === edges &&
        prev.areasKey === areasKey &&
        prev.compact === compact &&
        prev.resetSignal === resetSignal
      ) {
        return;
      }
      lastGlobalTopoRef.current = { nodes, edges, areasKey, compact, resetSignal };
    } else {
      lastGlobalTopoRef.current = null;
    }

    const isHardReset = lastResetSignalRef.current !== resetSignal;
    if (isHardReset) {
      lastResetSignalRef.current = resetSignal;
      posCacheRef.clear();
      hullLabelCacheRef.current.clear();
      hullGeometryCacheRef.current = { key: "", nodeSnapshot: new Map(), hulls: [] };
      labelStateCacheRef.current.clear();
    }

    const sInit = settingsRef.current;
    let simNodes: SimNode[];
    let hadAllCached = false;
    let activeChanged = false;
    let autoFitChanged = false;

    if (isEgoMode && activeSlug) {
      const egoInfo = computeEgocentricGraphInfo(activeSlug, nodes, edges);
      egoInfoRef.current = egoInfo;
      activeChanged = lastActiveSlugRef.current !== activeSlug;
      lastActiveSlugRef.current = activeSlug;
      autoFitChanged = lastAutoFitKeyRef.current !== autoFitKey;
      lastAutoFitKeyRef.current = autoFitKey;

      const existingForEgo =
        isInitialTopologyRef.current || isHardReset || activeChanged
          ? undefined
          : engine.nodeBySlug;
      simNodes = seedEgocentricNodes(
        nodes,
        edges,
        activeSlug,
        egoInfo,
        existingForEgo,
        sInit.linkDistance
      );
    } else {
      egoInfoRef.current = null;
      const anchors = computeAreaAnchors(
        effectiveAreasRef.current,
        nodes,
        compact,
        sInit.areaSpread,
        groupingModeRef.current,
        edges
      );
      areaAnchorsRef.current = anchors;
      const subOffsets = computeSubareaOffsets(
        nodes,
        anchors,
        sInit.areaSpread,
        groupingModeRef.current,
        edges
      );
      subareaOffsetsRef.current = subOffsets;

      const existingMap = isHardReset ? new Map<string, SimNode>() : engine.nodeBySlug;
      hadAllCached =
        !isHardReset &&
        nodes.length > 0 &&
        nodes.every((n) => existingMap.has(n.slug) || posCacheRef.has(n.slug));
      simNodes = reconcileSimNodes(
        nodes,
        existingMap,
        posCacheRef,
        anchors,
        edges,
        groupingModeRef.current,
        subOffsets
      );
    }

    const nodeBySlug = new Map(simNodes.map((n) => [n.slug, n]));

    const simLinks: SimLink[] = edges
      .filter((e) => nodeBySlug.has(e.source) && nodeBySlug.has(e.target))
      .map((e) => ({
        source: e.source,
        target: e.target,
        type: e.type,
      }));

    const neighbors = new Map<string, Set<string>>();
    for (const n of simNodes) neighbors.set(n.slug, new Set([n.slug]));
    for (const e of edges) {
      neighbors.get(e.source)?.add(e.target);
      neighbors.get(e.target)?.add(e.source);
    }

    engine.simNodes = simNodes;
    engine.simLinks = simLinks;
    engine.nodeBySlug = nodeBySlug;
    engine.neighbors = neighbors;
    if (engine.hoveredSlug && !nodeBySlug.has(engine.hoveredSlug)) {
      engine.hoveredSlug = null;
    }

    const sim = engine.simulation;
    sim.nodes(simNodes);
    const linkForce = sim.force("link") as ReturnType<typeof forceLink<SimNode, SimLink>> | undefined;
    linkForce?.links(simLinks);

    if (isEgoMode) {
      const radialForce = sim.force("egoRadial") as
        | ReturnType<typeof forceRadial<SimNode>>
        | undefined;
      radialForce?.radius((d) =>
        getEgocentricRingRadius(
          egoInfoRef.current?.hopBySlug.get(d.slug) ?? 1,
          egoInfoRef.current?.hopCounts.get(1) ?? 4,
          settingsRef.current.linkDistance
        )
      );
    }

    const isInitial = isInitialTopologyRef.current;
    isInitialTopologyRef.current = false;

    if (isEgoMode) {
      if (isInitial || isHardReset || activeChanged) {
        sim.alpha(1);
        for (let i = 0; i < 65; i++) sim.tick();
        sim.alpha(0.12).restart();
        engine.fitToView(!isInitial);
      } else {
        sim.alpha(0.6);
        for (let i = 0; i < 36; i++) sim.tick();
        sim.alpha(0.14).restart();
        if (autoFitChanged) {
          engine.fitToView(true);
        } else {
          engine.scheduleDraw();
        }
      }
    } else if (isInitial || isHardReset) {
      if (hadAllCached && !isHardReset) {
        // Reopened with cached layout: settle gently with zero initial explosion
        sim.alpha(0.08);
        for (let i = 0; i < 8; i++) sim.tick();
        sim.alpha(0).stop();
      } else {
        // Fresh layout or reset: pre-warm synchronously before first frame
        sim.alpha(1);
        for (let i = 0; i < 180; i++) sim.tick();
        sim.alpha(0.05).restart();
      }
      engine.fitToView(isHardReset);
    } else {
      sim.alpha(0.26).restart();
      engine.scheduleDraw();
    }
  }, [nodes, edges, areasKey, compact, resetSignal, activeSlug, autoFitKey]);

  // 3. Live visual-only redraws
  useEffect(() => {
    engineRef.current?.scheduleDraw();
  }, [
    theme,
    visualStyle,
    activeSlug,
    effectiveAreas,
    effectiveGroupingMode,
    queryContext,
    highlightFocus,
    settings.groups,
    settings.showAreaHulls,
    settings.showAreaLabels,
    settings.includeSecondaryInHulls,
    settings.includeSecondaryInSubjectHulls,
    settings.areaHullPadding,
    settings.areaHullOpacity,
    settings.areaHullBorder,
    settings.areaLabelSize,
    settings.textFadeThreshold,
    settings.maxLabelLength,
    settings.preventLabelOverlap,
    settings.nodeSizeScale,
    settings.linkThickness,
    settings.wikilinkOpacity,
    settings.showArrows,
  ]);

  // 4. Live force updates
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    if (skipNextForceEffectRef.current) {
      skipNextForceEffectRef.current = false;
      return;
    }
    const sim = engine.simulation;

    const baseDist = compact ? settings.linkDistance * 0.72 : settings.linkDistance;
    const repel = compact ? settings.repelStrength * 0.52 : settings.repelStrength;
    const collideR = compact
      ? Math.max(18, settings.collideRadius * 0.9)
      : settings.collideRadius;

    const linkForce = sim.force("link") as
      | ReturnType<typeof forceLink<SimNode, SimLink>>
      | undefined;
    if (linkForce) {
      linkForce
        .distance((l) =>
          computeLinkDistance(
            l.source as SimNode,
            l.target as SimNode,
            baseDist,
            compact,
            effectiveGroupingMode
          )
        )
        .strength((l) =>
          computeLinkStrength(
            l.source as SimNode,
            l.target as SimNode,
            l.type,
            settings.linkStrength,
            compact,
            effectiveGroupingMode
          )
        );
    }

    const chargeForce = sim.force("charge") as ReturnType<typeof forceManyBody<SimNode>> | undefined;
    if (chargeForce) {
      if (compact) {
        chargeForce.strength(-repel).distanceMin(1).distanceMax(Infinity);
      } else {
        chargeForce
          .strength((d) => -repel * (0.85 + Math.min(d.degree, 12) * 0.035))
          .distanceMin(18)
          .distanceMax(Math.max(420, settings.areaSpread * 2.8));
      }
    }

    if (compact) {
      const radialForce = sim.force("egoRadial") as
        | ReturnType<typeof forceRadial<SimNode>>
        | undefined;
      radialForce?.radius((d) =>
        getEgocentricRingRadius(
          egoInfoRef.current?.hopBySlug.get(d.slug) ?? 1,
          egoInfoRef.current?.hopCounts.get(1) ?? 4,
          settings.linkDistance
        )
      );
    } else {
      const anchors = computeAreaAnchors(
        effectiveAreasRef.current,
        nodesRef.current,
        compact,
        settings.areaSpread,
        effectiveGroupingMode,
        edgesRef.current
      );
      areaAnchorsRef.current = anchors;
      const subOffsets = computeSubareaOffsets(
        nodesRef.current,
        anchors,
        settings.areaSpread,
        effectiveGroupingMode,
        edgesRef.current
      );
      subareaOffsetsRef.current = subOffsets;

      const cx = sim.force("centerX") as ReturnType<typeof forceX<SimNode>> | undefined;
      const cy = sim.force("centerY") as ReturnType<typeof forceY<SimNode>> | undefined;
      cx?.strength(settings.centerStrength);
      cy?.strength(settings.centerStrength);
    }

    const collide = sim.force("collide") as ReturnType<typeof forceCollide<SimNode>> | undefined;
    if (collide) {
      if (compact) {
        collide.radius(collideR).strength(0.7).iterations(1);
      } else {
        collide
          .radius((d) => Math.max(collideR, engine.nodeRadius(d) + 14))
          .strength(0.65)
          .iterations(2);
      }
    }

    const modeChanged = prevGroupingModeRef.current !== effectiveGroupingMode;
    const largeSpreadJump = Math.abs(prevAreaSpreadRef.current - settings.areaSpread) >= 40;
    prevGroupingModeRef.current = effectiveGroupingMode;
    prevAreaSpreadRef.current = settings.areaSpread;

    sim.alpha(modeChanged || largeSpreadJump ? 0.65 : 0.18).restart();
    engine.scheduleDraw();
  }, [
    compact,
    effectiveGroupingMode,
    settings.centerStrength,
    settings.repelStrength,
    settings.linkStrength,
    settings.linkDistance,
    settings.areaClusterStrength,
    settings.areaSpread,
    settings.collideRadius,
  ]);

  return (
    <div ref={containerRef} class={`graph-canvas-wrap ${compact ? "is-compact" : ""}`}>
      <canvas ref={canvasRef} />
      {!compact ? (
        <div class="graph-canvas-controls" role="group" aria-label="Graph viewport controls">
          <button
            type="button"
            class="icon-btn-xs"
            onClick={() => engineRef.current?.zoomBy(1.25)}
            title="Zoom in"
            aria-label="Zoom in"
          >
            <Plus size={14} />
          </button>
          <button
            type="button"
            class="icon-btn-xs"
            onClick={() => engineRef.current?.zoomBy(0.8)}
            title="Zoom out"
            aria-label="Zoom out"
          >
            <Minus size={14} />
          </button>
          <button
            type="button"
            class="icon-btn-xs"
            onClick={() => engineRef.current?.fitToView(true)}
            title="Fit graph to view (or double-click background)"
            aria-label="Fit graph to view"
          >
            <Maximize2 size={13} />
          </button>
        </div>
      ) : (
        <>
          <div
            class="graph-canvas-controls is-compact"
            role="group"
            aria-label="Local graph viewport controls"
          >
            <button
              type="button"
              class="icon-btn-xs"
              onClick={() => engineRef.current?.fitToView(true)}
              title="Fit local graph to view (or double-click background)"
              aria-label="Fit local graph to view"
            >
              <LocateFixed size={13} />
            </button>
          </div>
          {emptyHint && <div class="graph-local-empty-hint">{emptyHint}</div>}
          {activeSlug && (
            <div class="graph-local-legend" aria-label="Local graph directional legend">
              <span class="local-legend-item" title="Incoming prerequisite (must be learned first)">
                <span class="local-legend-ring is-prereq" /> Prereq
              </span>
              <span class="local-legend-item" title="Outgoing dependent (unlocked by this concept)">
                <span class="local-legend-ring is-dependent" /> Unlocks
              </span>
              <span class="local-legend-item" title="General conceptual link">
                <span class="local-legend-ring is-related" /> Related
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
