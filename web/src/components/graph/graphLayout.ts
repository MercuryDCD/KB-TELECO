import type { SimulationLinkDatum, SimulationNodeDatum } from "d3-force";
import type {
  AreaOverride,
  GraphGroupRule,
  GraphGroupingMode,
} from "../../store/useGraphSettings";
import type { AreaGroup, ConceptNode, GraphEdge, GraphNode, StudyMap } from "../../types";

export type LocalNodeRole = "active" | "prerequisite" | "dependent" | "related" | "hop2";
export type LocalGraphFilter = "all" | "prereqs" | "ancestors";

export interface EgocentricGraphInfo {
  hopBySlug: Map<string, number>;
  roleBySlug: Map<string, LocalNodeRole>;
  hopCounts: Map<number, number>;
}

export interface EffectiveAreaGroup extends AreaGroup {
  showHull: boolean;
}

export interface SimNode extends SimulationNodeDatum, GraphNode {}

export interface SimLink extends SimulationLinkDatum<SimNode> {
  type: "prerequisite" | "link";
}

export interface GraphTransform {
  x: number;
  y: number;
  k: number;
}

export interface FitTransformOptions {
  padding?: number;
  minScale?: number;
  maxScale?: number;
  defaultScale?: number;
}

/**
 * Compute a pan/zoom transform that frames all positioned nodes cleanly inside the viewport.
 */
export function computeFitTransform(
  nodes: Array<{ x?: number; y?: number; r?: number }>,
  width: number,
  height: number,
  options: FitTransformOptions = {}
): GraphTransform {
  const padding = options.padding ?? 48;
  const minScale = options.minScale ?? 0.3;
  const maxScale = options.maxScale ?? 1.65;
  const defaultScale = options.defaultScale ?? 0.96;

  const valid = nodes.filter(
    (n): n is { x: number; y: number; r?: number } =>
      typeof n.x === "number" &&
      Number.isFinite(n.x) &&
      typeof n.y === "number" &&
      Number.isFinite(n.y)
  );
  if (valid.length === 0 || width <= 0 || height <= 0) {
    return { x: width / 2, y: height / 2, k: defaultScale };
  }

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const n of valid) {
    const r = n.r ?? 12;
    if (n.x - r < minX) minX = n.x - r;
    if (n.x + r > maxX) maxX = n.x + r;
    if (n.y - r < minY) minY = n.y - r;
    if (n.y + r > maxY) maxY = n.y + r;
  }

  const spanX = Math.max(40, maxX - minX);
  const spanY = Math.max(40, maxY - minY);
  const availW = Math.max(60, width - padding * 2);
  const availH = Math.max(60, height - padding * 2);
  const rawK = Math.min(availW / spanX, availH / spanY);
  const k = Math.min(maxScale, Math.max(minScale, rawK));
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;

  return {
    x: width / 2 - cx * k,
    y: height / 2 - cy * k,
    k,
  };
}

/**
 * Exponentially interpolate current camera transform toward target; returns true once converged.
 */
export function stepTransformLerp(
  current: GraphTransform,
  target: GraphTransform,
  factor = 0.24
): { next: GraphTransform; done: boolean } {
  const dx = target.x - current.x;
  const dy = target.y - current.y;
  const dk = target.k - current.k;
  if (Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25 && Math.abs(dk) < 0.0015) {
    return { next: { ...target }, done: true };
  }
  return {
    next: {
      x: current.x + dx * factor,
      y: current.y + dy * factor,
      k: current.k + dk * factor,
    },
    done: false,
  };
}

/**
 * Compute a new transform zoomed around a screen-space focal point (sx, sy).
 */
export function zoomTransformAround(
  base: GraphTransform,
  sx: number,
  sy: number,
  nextK: number
): GraphTransform {
  const scaleChange = nextK / (base.k || 1);
  return {
    x: sx - (sx - base.x) * scaleChange,
    y: sy - (sy - base.y) * scaleChange,
    k: nextK,
  };
}

/**
 * Reconcile incoming GraphNodes with previously simulated positions so filtering or
 * incremental graph updates preserve existing layout instead of teleporting nodes.
 */
export function reconcileSimNodes(
  nodes: GraphNode[],
  existingNodes: Map<string, SimNode>,
  posCache: Map<string, { x: number; y: number }>,
  anchors: Map<string, { x: number; y: number }>,
  edges?: Array<{ source: string; target: string }>,
  mode: GraphGroupingMode = "area",
  subareaOffsets?: Map<string, { x: number; y: number }>
): SimNode[] {
  const nodeMap = new Map(nodes.map((n) => [n.slug, n]));
  const neighborPos = new Map<string, Array<{ x: number; y: number }>>();
  if (edges) {
    const lookup = (slug: string) => {
      const ex = existingNodes.get(slug);
      if (ex && ex.x !== undefined && ex.y !== undefined) return { x: ex.x, y: ex.y };
      return posCache.get(slug);
    };
    for (const e of edges) {
      const srcNode = nodeMap.get(e.source);
      const tgtNode = nodeMap.get(e.target);
      if (!srcNode || !tgtNode || !sharesAnyArea(srcNode, tgtNode, mode)) continue;
      const sp = lookup(e.source);
      const tp = lookup(e.target);
      if (sp && !tp) {
        if (!neighborPos.has(e.target)) neighborPos.set(e.target, []);
        neighborPos.get(e.target)!.push(sp);
      } else if (tp && !sp) {
        if (!neighborPos.has(e.source)) neighborPos.set(e.source, []);
        neighborPos.get(e.source)!.push(tp);
      }
    }
  }

  return nodes.map((n, idx) => {
    const prev = existingNodes.get(n.slug);
    if (prev && prev.x !== undefined && prev.y !== undefined) {
      return {
        ...n,
        x: prev.x,
        y: prev.y,
        vx: prev.vx ?? 0,
        vy: prev.vy ?? 0,
        fx: prev.fx ?? null,
        fy: prev.fy ?? null,
      };
    }
    const cached = posCache.get(n.slug);
    if (cached) {
      return { ...n, x: cached.x, y: cached.y, vx: 0, vy: 0 };
    }
    const near = neighborPos.get(n.slug);
    const angle = (idx * 2.39996) % (Math.PI * 2);
    const jitter = 24 + (idx % 5) * 14;
    if (near && near.length > 0) {
      const avgX = near.reduce((acc, p) => acc + p.x, 0) / near.length;
      const avgY = near.reduce((acc, p) => acc + p.y, 0) / near.length;
      return {
        ...n,
        x: avgX + Math.cos(angle) * jitter,
        y: avgY + Math.sin(angle) * jitter,
      };
    }
    const anchor = computeNodeTargetAnchor(n, anchors, mode, subareaOffsets);
    return {
      ...n,
      x: anchor.x + Math.cos(angle) * jitter,
      y: anchor.y + Math.sin(angle) * jitter,
    };
  });
}

export function applyAreaOverrides(
  areas: AreaGroup[],
  overrides?: Record<string, AreaOverride>
): EffectiveAreaGroup[] {
  return areas.map((area) => {
    const ov = overrides?.[area.area];
    const customLabel = ov?.label?.trim();
    return {
      ...area,
      label: customLabel && customLabel.length > 0 ? customLabel : area.label,
      color: ov?.color || area.color,
      showHull: ov?.showHull ?? true,
    };
  });
}

export function getNodeAreas(node: Pick<GraphNode, "area" | "areas">): string[] {
  if (Array.isArray(node.areas) && node.areas.length > 0) {
    return node.areas;
  }
  return node.area ? [node.area] : [];
}

export const UNMAPPED_SUBJECT_ID = "__unmapped__";

const SUBJECT_PALETTE = [
  "#38bdf8",
  "#34d399",
  "#a78bfa",
  "#fbbf24",
  "#fb7185",
  "#2dd4bf",
  "#f97316",
  "#818cf8",
];

export function getNodeCommunityIds(
  node: Pick<GraphNode, "area" | "areas" | "maps" | "status">,
  mode: GraphGroupingMode = "area"
): string[] {
  if (mode === "subject") {
    return Array.isArray(node.maps) && node.maps.length > 0 ? node.maps : [UNMAPPED_SUBJECT_ID];
  }
  if (mode === "status") {
    return [node.status === "consolidated" ? "consolidated" : "seed"];
  }
  return getNodeAreas(node);
}

export function sharesAnyArea(
  a: Pick<GraphNode, "area" | "areas" | "maps" | "status">,
  b: Pick<GraphNode, "area" | "areas" | "maps" | "status">,
  mode: GraphGroupingMode = "area"
): boolean {
  const idsA = getNodeCommunityIds(a, mode);
  const idsB = getNodeCommunityIds(b, mode);
  return idsA.some((id) => idsB.includes(id));
}

function sharesPrimaryCommunity(
  a: Pick<GraphNode, "area" | "areas" | "maps" | "status">,
  b: Pick<GraphNode, "area" | "areas" | "maps" | "status">,
  mode: GraphGroupingMode
): boolean {
  const pA = getNodeCommunityIds(a, mode)[0];
  const pB = getNodeCommunityIds(b, mode)[0];
  return Boolean(pA && pA === pB);
}

function sharesSameSubarea(
  a: Pick<GraphNode, "area" | "subarea">,
  b: Pick<GraphNode, "area" | "subarea">,
  mode: GraphGroupingMode
): boolean {
  if (mode !== "area") return false;
  const sa = a.subarea?.trim();
  const sb = b.subarea?.trim();
  return Boolean(sa && sb && a.area === b.area && sa === sb);
}

/**
 * Target edge length: tightest within a subarea, moderate within the same primary
 * community, and airy across distinct communities so clusters visibly separate.
 */
export function computeLinkDistance(
  src: Pick<GraphNode, "area" | "subarea" | "areas" | "maps" | "status">,
  tgt: Pick<GraphNode, "area" | "subarea" | "areas" | "maps" | "status">,
  baseDist: number,
  compact: boolean,
  mode: GraphGroupingMode = "area"
): number {
  if (compact) return baseDist;
  if (sharesSameSubarea(src, tgt, mode)) return baseDist * 0.56;
  if (sharesPrimaryCommunity(src, tgt, mode)) return baseDist * 0.88;
  if (sharesAnyArea(src, tgt, mode)) return baseDist * 0.96;
  return baseDist * 1.55;
}

/**
 * Spring stiffness for a link, balancing prerequisite emphasis, subarea cohesion,
 * and gentle degree dampening so high-degree hubs breathe rather than collapse.
 */
export function computeLinkStrength(
  src: Pick<GraphNode, "area" | "subarea" | "areas" | "maps" | "status" | "degree">,
  tgt: Pick<GraphNode, "area" | "subarea" | "areas" | "maps" | "status" | "degree">,
  type: "prerequisite" | "link",
  linkStrengthSetting: number,
  compact: boolean,
  mode: GraphGroupingMode = "area"
): number {
  if (compact) {
    return (type === "prerequisite" ? 0.72 : 0.42) * linkStrengthSetting;
  }
  const base = type === "prerequisite" ? 0.92 : 0.74;
  const communityMult = sharesSameSubarea(src, tgt, mode)
    ? 1.35
    : sharesPrimaryCommunity(src, tgt, mode)
    ? 1.0
    : sharesAnyArea(src, tgt, mode)
    ? 1.15
    : 0.5;
  const minDeg = Math.max(1, Math.min(src.degree || 1, tgt.degree || 1));
  return (base * communityMult * linkStrengthSetting) / Math.pow(minDeg, 0.35);
}

export function buildSegmentationCommunities(params: {
  mode: GraphGroupingMode;
  areas: AreaGroup[];
  maps?: Record<string, StudyMap>;
  mapOrder?: string[];
  nodes?: GraphNode[];
  areaOverrides?: Record<string, AreaOverride>;
}): EffectiveAreaGroup[] {
  const { mode, areas, maps = {}, mapOrder = Object.keys(maps), nodes = [], areaOverrides } = params;
  if (mode === "area") {
    return applyAreaOverrides(areas, areaOverrides);
  }
  if (mode === "status") {
    return [
      {
        area: "consolidated",
        label: "Consolidated",
        color: "#34d399",
        orderedSlugs: [],
        secondarySlugs: [],
        showHull: true,
      },
      {
        area: "seed",
        label: "Seed",
        color: "#fbbf24",
        orderedSlugs: [],
        secondarySlugs: [],
        showHull: true,
      },
    ];
  }

  const orderedSlugs = mapOrder.length > 0 ? mapOrder : Object.keys(maps);
  const groups: EffectiveAreaGroup[] = [];
  orderedSlugs.forEach((slug, idx) => {
    const m = maps[slug];
    if (!m) return;
    groups.push({
      area: slug,
      label: m.shortTitle || m.subject || slug,
      color: SUBJECT_PALETTE[idx % SUBJECT_PALETTE.length],
      orderedSlugs: m.orderedSlugs ?? [],
      secondarySlugs: [],
      showHull: true,
    });
  });

  if (nodes.some((n) => !n.maps || n.maps.length === 0)) {
    groups.push({
      area: UNMAPPED_SUBJECT_ID,
      label: "Standalone / Unmapped",
      color: "#94a3b8",
      orderedSlugs: [],
      secondarySlugs: [],
      showHull: false,
    });
  }
  return groups;
}

function orderByEdgeAffinity(
  orderedIds: string[],
  nodeKeyBySlug: Map<string, string>,
  edges: GraphEdge[]
): string[] {
  if (orderedIds.length <= 2 || edges.length === 0) return orderedIds;

  const counts = new Map<string, number>();
  for (const id of orderedIds) counts.set(id, 0);
  for (const key of nodeKeyBySlug.values()) {
    if (counts.has(key)) counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  const adj = new Map<string, Map<string, number>>();
  for (const id of orderedIds) adj.set(id, new Map());
  for (const e of edges) {
    const a = nodeKeyBySlug.get(e.source);
    const b = nodeKeyBySlug.get(e.target);
    if (!a || !b || a === b) continue;
    const mapA = adj.get(a);
    const mapB = adj.get(b);
    if (!mapA || !mapB) continue;
    mapA.set(b, (mapA.get(b) ?? 0) + 1);
    mapB.set(a, (mapB.get(a) ?? 0) + 1);
  }

  const remaining = new Set(orderedIds);
  const start = [...orderedIds].sort((a, b) => (counts.get(b) ?? 0) - (counts.get(a) ?? 0))[0];
  const result = [start];
  remaining.delete(start);

  while (remaining.size > 0) {
    const last = result[result.length - 1];
    const lastAdj = adj.get(last);
    let bestId = "";
    let bestScore = -1;
    for (const cand of remaining) {
      const linkScore = (lastAdj?.get(cand) ?? 0) * 10;
      const sizeScore = (counts.get(cand) ?? 0) * 0.01;
      const score = linkScore + sizeScore;
      if (score > bestScore) {
        bestScore = score;
        bestId = cand;
      }
    }
    result.push(bestId);
    remaining.delete(bestId);
  }

  return result;
}

function orderCommunitiesByAffinity(
  orderedIds: string[],
  nodes: GraphNode[],
  edges: GraphEdge[],
  mode: GraphGroupingMode
): string[] {
  if (orderedIds.length <= 2 || edges.length === 0) return orderedIds;
  const primaryBySlug = new Map<string, string>();
  for (const n of nodes) {
    const primary = getNodeCommunityIds(n, mode)[0];
    if (primary) primaryBySlug.set(n.slug, primary);
  }
  return orderByEdgeAffinity(orderedIds, primaryBySlug, edges);
}

export function computeAreaAnchors(
  areas: AreaGroup[],
  nodes: GraphNode[],
  compact: boolean,
  spread = 280,
  mode: GraphGroupingMode = "area",
  edges: GraphEdge[] = []
): Map<string, { x: number; y: number }> {
  const present = new Set<string>();
  const primaryCounts = new Map<string, number>();
  for (const n of nodes) {
    const ids = getNodeCommunityIds(n, mode);
    if (ids[0]) {
      primaryCounts.set(ids[0], (primaryCounts.get(ids[0]) ?? 0) + 1);
    }
    for (const id of ids) {
      present.add(id);
    }
  }

  const baseOrdered = areas.map((a) => a.area).filter((id) => present.has(id));
  for (const id of present) {
    if (!baseOrdered.includes(id)) baseOrdered.push(id);
  }

  const map = new Map<string, { x: number; y: number }>();
  if (baseOrdered.length <= 1) {
    for (const id of baseOrdered) map.set(id, { x: 0, y: 0 });
    return map;
  }

  const radius = compact ? Math.max(40, Math.round(spread * 0.433)) : spread;
  if (baseOrdered.length === 2) {
    map.set(baseOrdered[0], { x: -radius, y: 0 });
    map.set(baseOrdered[1], { x: radius, y: 0 });
    return map;
  }

  const ordered = orderCommunitiesByAffinity(baseOrdered, nodes, edges, mode);
  const weights = ordered.map(
    (id) => 0.7 + Math.sqrt(Math.max(1, primaryCounts.get(id) ?? 1)) * 0.45
  );
  const totalW = weights.reduce((acc, w) => acc + w, 0) || 1;
  const aspectX = compact ? 1 : 1.14;
  const aspectY = compact ? 1 : 0.88;

  let angleCursor = -Math.PI / 2;
  ordered.forEach((id, idx) => {
    const slice = (weights[idx] / totalW) * Math.PI * 2;
    const angle = angleCursor + slice / 2;
    angleCursor += slice;
    const count = primaryCounts.get(id) ?? 1;
    const sizeFactor = 0.82 + Math.min(0.38, Math.sqrt(count) * 0.085);
    const r = radius * sizeFactor;
    map.set(id, {
      x: Math.cos(angle) * r * aspectX,
      y: Math.sin(angle) * r * aspectY,
    });
  });
  return map;
}

/**
 * Compute gentle local offsets for distinct subareas inside each macro-area so
 * concepts sharing a subarea coalesce into organic sub-neighborhoods instead of
 * piling onto a single cluster point.
 */
export function computeSubareaOffsets(
  nodes: GraphNode[],
  anchors: Map<string, { x: number; y: number }>,
  spread: number,
  mode: GraphGroupingMode = "area",
  edges: GraphEdge[] = []
): Map<string, { x: number; y: number }> {
  const offsets = new Map<string, { x: number; y: number }>();
  if (mode !== "area" || spread <= 0) return offsets;

  const subareasByArea = new Map<string, string[]>();
  const subBySlug = new Map<string, string>();
  for (const n of nodes) {
    const sub = n.subarea?.trim();
    if (!n.area || !sub) continue;
    subBySlug.set(n.slug, `${n.area}::${sub}`);
    let list = subareasByArea.get(n.area);
    if (!list) {
      list = [];
      subareasByArea.set(n.area, list);
    }
    if (!list.includes(sub)) list.push(sub);
  }

  for (const [areaId, subs] of subareasByArea.entries()) {
    if (subs.length <= 1) continue;
    const baseSorted = [...subs]
      .sort((a, b) => a.localeCompare(b))
      .map((s) => `${areaId}::${s}`);
    const orderedKeys = orderByEdgeAffinity(baseSorted, subBySlug, edges);
    const subRadius = spread * (0.27 + Math.min(0.11, orderedKeys.length * 0.025));
    const areaPos = anchors.get(areaId) ?? { x: 0, y: 0 };
    const baseAngle = Math.atan2(areaPos.y, areaPos.x);
    orderedKeys.forEach((key, idx) => {
      const theta = baseAngle + (idx / orderedKeys.length) * Math.PI * 2;
      offsets.set(key, {
        x: Math.cos(theta) * subRadius,
        y: Math.sin(theta) * subRadius,
      });
    });
  }

  return offsets;
}

/**
 * Compute target cluster coordinate for a node.
 * Single-community nodes pull to their community anchor; multi-community nodes pull
 * to a primary-weighted centroid (keeping them in their home neighborhood while leaning
 * toward bridge communities), plus an optional subarea micro-offset.
 */
export function computeNodeTargetAnchor(
  node: Pick<GraphNode, "area" | "subarea" | "areas" | "maps" | "status">,
  anchors: Map<string, { x: number; y: number }>,
  mode: GraphGroupingMode = "area",
  subareaOffsets?: Map<string, { x: number; y: number }>
): { x: number; y: number } {
  const nodeCommunities = getNodeCommunityIds(node, mode);
  let base: { x: number; y: number };

  if (nodeCommunities.length === 0) {
    base = { x: 0, y: 0 };
  } else if (nodeCommunities.length === 1) {
    base = anchors.get(nodeCommunities[0]) ?? { x: 0, y: 0 };
  } else {
    const primaryWeight = nodeCommunities.length === 2 ? 0.64 : 0.58;
    const secWeight = (1 - primaryWeight) / (nodeCommunities.length - 1);
    let sumX = 0;
    let sumY = 0;
    let totalW = 0;

    nodeCommunities.forEach((id, idx) => {
      const pos = anchors.get(id);
      if (!pos) return;
      const w = idx === 0 ? primaryWeight : secWeight;
      sumX += pos.x * w;
      sumY += pos.y * w;
      totalW += w;
    });

    base = totalW === 0 ? { x: 0, y: 0 } : { x: sumX / totalW, y: sumY / totalW };
  }

  if (mode === "area" && subareaOffsets && node.subarea) {
    const offset = subareaOffsets.get(`${node.area}::${node.subarea.trim()}`);
    if (offset) {
      const offsetWeight = nodeCommunities.length > 1 ? 0.72 : 1;
      return { x: base.x + offset.x * offsetWeight, y: base.y + offset.y * offsetWeight };
    }
  }
  return base;
}

/**
 * Progressive homing force toward each node's target community/subarea anchor.
 * Inside `homeRadius`, attraction stays gentle so links shape local neighborhoods;
 * beyond it, elasticity ramps up so nodes dragged or pulled into another cluster
 * return cleanly to their own subarea or subject.
 */
export function createClusterReturnForce(
  getTarget: (node: SimNode) => { x: number; y: number },
  getStrength: () => number,
  homeRadius = 36
) {
  let simNodes: SimNode[] = [];

  function force(alpha: number) {
    const strength = getStrength();
    if (strength <= 0) return;
    for (const node of simNodes) {
      const target = getTarget(node);
      const dx = target.x - (node.x ?? 0);
      const dy = target.y - (node.y ?? 0);
      const dist = Math.hypot(dx, dy);
      if (dist <= 1e-6) continue;
      const excess = Math.max(0, dist - homeRadius);
      const multiplier = 1 + Math.min(3.2, excess / 60);
      const k = strength * multiplier * alpha;
      node.vx = (node.vx ?? 0) + dx * k;
      node.vy = (node.vy ?? 0) + dy * k;
    }
  }

  force.initialize = (nodes: SimNode[]) => {
    simNodes = nodes;
  };

  return force;
}

export interface GraphQueryContext {
  concepts?: Record<string, Pick<ConceptNode, "aliases">>;
  maps?: Record<string, Pick<StudyMap, "shortTitle" | "subject">>;
  areaLabels?: Record<string, string>;
}

function tokenizeQueryClause(clause: string): string[] {
  const tokens: string[] = [];
  let i = 0;
  while (i < clause.length) {
    while (i < clause.length && /\s/.test(clause[i])) i++;
    if (i >= clause.length) break;
    let token = "";
    let inQuotes = false;
    while (i < clause.length) {
      const ch = clause[i];
      if (ch === '"') {
        inQuotes = !inQuotes;
        i++;
        continue;
      }
      if (!inQuotes && /\s/.test(ch)) break;
      token += ch;
      i++;
    }
    if (token.length > 0) tokens.push(token);
  }
  return tokens;
}

function matchSingleToken(
  node: GraphNode,
  rawToken: string,
  ctx?: GraphQueryContext
): boolean {
  let token = rawToken;
  let negated = false;
  if (token.startsWith("-") && token.length > 1) {
    negated = true;
    token = token.slice(1);
  }

  const colonIdx = token.indexOf(":");
  const prefix = colonIdx > 0 ? token.slice(0, colonIdx).toLowerCase() : "";
  const rawValue = colonIdx > 0 ? token.slice(colonIdx + 1) : token;
  const val = rawValue.trim().toLowerCase();

  if (!val) {
    return false;
  }

  const aliases = ctx?.concepts?.[node.slug]?.aliases ?? [];
  const nodeAreas = getNodeAreas(node);
  const nodeSources = node.sources ?? [];
  const nodeMaps = node.maps ?? [];

  let matched = false;
  switch (prefix) {
    case "area":
      matched = nodeAreas.some((a) => {
        const label = ctx?.areaLabels?.[a] ?? "";
        return a.toLowerCase().includes(val) || label.toLowerCase().includes(val);
      });
      break;
    case "status":
      matched = node.status.toLowerCase().includes(val);
      break;
    case "source":
      matched = nodeSources.some((s) => s.toLowerCase().includes(val));
      break;
    case "map":
    case "subject":
      matched = nodeMaps.some((m) => {
        const meta = ctx?.maps?.[m];
        return (
          m.toLowerCase().includes(val) ||
          (meta?.shortTitle?.toLowerCase().includes(val) ?? false) ||
          (meta?.subject?.toLowerCase().includes(val) ?? false)
        );
      });
      break;
    case "alias":
      matched = aliases.some((a) => a.toLowerCase().includes(val));
      break;
    case "title":
      matched = node.title.toLowerCase().includes(val) || node.slug.toLowerCase().includes(val);
      break;
    default: {
      const needle = token.toLowerCase();
      matched =
        node.title.toLowerCase().includes(needle) ||
        node.slug.toLowerCase().includes(needle) ||
        node.status.toLowerCase().includes(needle) ||
        aliases.some((a) => a.toLowerCase().includes(needle)) ||
        nodeAreas.some((a) => {
          const label = ctx?.areaLabels?.[a] ?? "";
          return a.toLowerCase().includes(needle) || label.toLowerCase().includes(needle);
        }) ||
        nodeSources.some((s) => s.toLowerCase().includes(needle)) ||
        nodeMaps.some((m) => {
          const meta = ctx?.maps?.[m];
          return (
            m.toLowerCase().includes(needle) ||
            (meta?.shortTitle?.toLowerCase().includes(needle) ?? false) ||
            (meta?.subject?.toLowerCase().includes(needle) ?? false)
          );
        });
      break;
    }
  }

  return negated ? !matched : matched;
}

/**
 * Match a GraphNode against an Obsidian-style query supporting:
 * `area:`, `status:`, `source:`, `map:`/`subject:`, `alias:`, `title:`,
 * bare text, `-negation`, `"quoted terms"`, space-separated AND, and `OR`.
 */
export function matchesGraphQuery(
  node: GraphNode,
  query: string,
  ctx?: GraphQueryContext
): boolean {
  const trimmed = query.trim();
  if (!trimmed) return false;

  const orClauses = trimmed
    .split(/\s+OR\s+/)
    .map((c) => c.trim())
    .filter(Boolean);
  if (orClauses.length === 0) return false;

  return orClauses.some((clause) => {
    const tokens = tokenizeQueryClause(clause);
    if (tokens.length === 0) return false;
    return tokens.every((tok) => matchSingleToken(node, tok, ctx));
  });
}

/**
 * Resolve the first enabled Group rule matching a node (Obsidian first-match-wins).
 */
export function resolveNodeGroupMatch(
  node: GraphNode,
  groups: GraphGroupRule[] | undefined,
  ctx?: GraphQueryContext
): GraphGroupRule | null {
  if (!groups || groups.length === 0) return null;
  for (const rule of groups) {
    if (!rule.enabled || !rule.query.trim()) continue;
    if (matchesGraphQuery(node, rule.query, ctx)) return rule;
  }
  return null;
}

/**
 * Count how many nodes win each Group rule (first-match semantics).
 */
export function countGroupRuleMatches(
  nodes: GraphNode[],
  groups: GraphGroupRule[] | undefined,
  ctx?: GraphQueryContext
): Map<string, number> {
  const counts = new Map<string, number>();
  if (!groups || groups.length === 0) return counts;
  for (const g of groups) counts.set(g.id, 0);
  for (const n of nodes) {
    const match = resolveNodeGroupMatch(n, groups, ctx);
    if (match) {
      counts.set(match.id, (counts.get(match.id) ?? 0) + 1);
    }
  }
  return counts;
}

export interface AncestralSubgraphResult {
  nodes: GraphNode[];
  edges: GraphEdge[];
  depthBySlug: Map<string, number>;
  orderedPath: string[];
}

/**
 * Walk backward transitively along prerequisite edges (source -> target) from targetSlug
 * to collect every foundational ancestor required to understand targetSlug, along with
 * a deterministic topological reading order ending at targetSlug.
 */
export function computeAncestralPrereqSubgraph(
  nodes: GraphNode[],
  edges: GraphEdge[],
  targetSlug: string
): AncestralSubgraphResult {
  const prereqEdges = edges.filter((e) => e.type === "prerequisite");
  const parentsByTarget = new Map<string, string[]>();
  for (const e of prereqEdges) {
    if (!parentsByTarget.has(e.target)) parentsByTarget.set(e.target, []);
    parentsByTarget.get(e.target)!.push(e.source);
  }

  const depthBySlug = new Map<string, number>([[targetSlug, 0]]);
  const queue: string[] = [targetSlug];
  for (let i = 0; i < queue.length; i++) {
    const curr = queue[i];
    const currDepth = depthBySlug.get(curr) ?? 0;
    for (const parent of parentsByTarget.get(curr) ?? []) {
      if (!depthBySlug.has(parent)) {
        depthBySlug.set(parent, currDepth + 1);
        queue.push(parent);
      }
    }
  }

  const subNodes = nodes.filter((n) => depthBySlug.has(n.slug));
  const subSet = new Set(subNodes.map((n) => n.slug));
  const subEdges = prereqEdges.filter((e) => subSet.has(e.source) && subSet.has(e.target));

  // Topological sort (Kahn's algorithm) from foundations -> targetSlug
  const inDeg = new Map<string, number>();
  const children = new Map<string, string[]>();
  const titleBySlug = new Map<string, string>();
  for (const n of subNodes) {
    inDeg.set(n.slug, 0);
    children.set(n.slug, []);
    titleBySlug.set(n.slug, n.title);
  }
  for (const e of subEdges) {
    if (e.source === e.target) continue;
    inDeg.set(e.target, (inDeg.get(e.target) ?? 0) + 1);
    children.get(e.source)?.push(e.target);
  }

  const cmp = (a: string, b: string) =>
    (depthBySlug.get(b) ?? 0) - (depthBySlug.get(a) ?? 0) ||
    (titleBySlug.get(a) ?? a).localeCompare(titleBySlug.get(b) ?? b);

  const ready = subNodes
    .filter((n) => (inDeg.get(n.slug) ?? 0) === 0)
    .map((n) => n.slug)
    .sort(cmp);
  const orderedPath: string[] = [];

  while (ready.length > 0) {
    const curr = ready.shift()!;
    orderedPath.push(curr);
    for (const next of children.get(curr) ?? []) {
      const deg = (inDeg.get(next) ?? 0) - 1;
      inDeg.set(next, deg);
      if (deg === 0) {
        ready.push(next);
        ready.sort(cmp);
      }
    }
  }

  if (orderedPath.length < subNodes.length) {
    for (const n of subNodes) {
      if (!orderedPath.includes(n.slug)) orderedPath.push(n.slug);
    }
  }

  return { nodes: subNodes, edges: subEdges, depthBySlug, orderedPath };
}

/**
 * Extract the 1-hop or 2-hop local subgraph around activeSlug, or the full transitive
 * prerequisite DAG when filter === "ancestors".
 */
export function computeLocalSubgraph(
  nodes: GraphNode[],
  edges: GraphEdge[],
  activeSlug: string,
  hops: 1 | 2,
  filter: LocalGraphFilter = "all"
): { nodes: GraphNode[]; edges: GraphEdge[] } {
  if (filter === "ancestors") {
    const res = computeAncestralPrereqSubgraph(nodes, edges, activeSlug);
    return { nodes: res.nodes, edges: res.edges };
  }

  const candidateEdges =
    filter === "prereqs" ? edges.filter((e) => e.type === "prerequisite") : edges;

  const visited = new Set<string>([activeSlug]);
  let frontier = new Set<string>([activeSlug]);

  for (let step = 0; step < hops; step++) {
    const next = new Set<string>();
    for (const edge of candidateEdges) {
      if (frontier.has(edge.source) && !visited.has(edge.target)) {
        visited.add(edge.target);
        next.add(edge.target);
      }
      if (frontier.has(edge.target) && !visited.has(edge.source)) {
        visited.add(edge.source);
        next.add(edge.source);
      }
    }
    frontier = next;
  }

  return {
    nodes: nodes.filter((n) => visited.has(n.slug)),
    edges: candidateEdges.filter((e) => visited.has(e.source) && visited.has(e.target)),
  };
}

/**
 * Classify each node in a local subgraph by hop distance and directional role
 * relative to activeSlug (incoming prerequisite, outgoing dependent, or general link).
 */
export function computeEgocentricGraphInfo(
  activeSlug: string,
  nodes: GraphNode[],
  edges: GraphEdge[]
): EgocentricGraphInfo {
  const adj = new Map<string, Set<string>>();
  for (const n of nodes) adj.set(n.slug, new Set());
  for (const e of edges) {
    adj.get(e.source)?.add(e.target);
    adj.get(e.target)?.add(e.source);
  }

  const hopBySlug = new Map<string, number>([[activeSlug, 0]]);
  const queue: string[] = [activeSlug];
  for (let i = 0; i < queue.length; i++) {
    const curr = queue[i];
    const currHop = hopBySlug.get(curr) ?? 0;
    for (const nb of adj.get(curr) ?? []) {
      if (!hopBySlug.has(nb)) {
        hopBySlug.set(nb, currHop + 1);
        queue.push(nb);
      }
    }
  }

  const prereqSet = new Set<string>();
  const dependentSet = new Set<string>();
  const relatedSet = new Set<string>();

  for (const e of edges) {
    if (e.type === "prerequisite") {
      if (e.target === activeSlug && e.source !== activeSlug) prereqSet.add(e.source);
      if (e.source === activeSlug && e.target !== activeSlug) dependentSet.add(e.target);
    } else {
      if (e.source === activeSlug && e.target !== activeSlug) relatedSet.add(e.target);
      if (e.target === activeSlug && e.source !== activeSlug) relatedSet.add(e.source);
    }
  }

  const roleBySlug = new Map<string, LocalNodeRole>();
  const hopCounts = new Map<number, number>();

  for (const n of nodes) {
    const hop = hopBySlug.get(n.slug) ?? 2;
    hopBySlug.set(n.slug, hop);
    hopCounts.set(hop, (hopCounts.get(hop) ?? 0) + 1);

    if (n.slug === activeSlug) {
      roleBySlug.set(n.slug, "active");
    } else if (prereqSet.has(n.slug)) {
      roleBySlug.set(n.slug, "prerequisite");
    } else if (dependentSet.has(n.slug)) {
      roleBySlug.set(n.slug, "dependent");
    } else if (relatedSet.has(n.slug)) {
      roleBySlug.set(n.slug, "related");
    } else {
      roleBySlug.set(n.slug, "hop2");
    }
  }

  return { hopBySlug, roleBySlug, hopCounts };
}

/**
 * Target radial layer distance around (0, 0) for compact egocentric graphs.
 */
export function getEgocentricRingRadius(
  hop: number,
  hop1Count: number,
  linkDistance = 150
): number {
  if (hop <= 0) return 0;
  const scale = Math.max(0.75, Math.min(1.25, linkDistance / 150));
  const r1 = Math.max(70, Math.min(108, (68 + hop1Count * 3.2) * scale));
  if (hop === 1) return r1;
  const step = Math.max(58, Math.min(82, 62 * scale));
  return r1 + step * (hop - 1);
}

function fanAnglesAround(centerAngle: number, count: number, maxArc: number): number[] {
  if (count <= 0) return [];
  if (count === 1) return [centerAngle];
  const arc = Math.min(maxArc, (count - 1) * 0.44);
  const start = centerAngle - arc / 2;
  const step = arc / (count - 1);
  return Array.from({ length: count }, (_, idx) => start + idx * step);
}

/**
 * Seed local graph nodes in clean egocentric radial layers (prereqs left,
 * dependents right, related top/bottom, 2-hop outer ring) while optionally
 * preserving coordinates of nodes already present for the same active note.
 */
export function seedEgocentricNodes(
  nodes: GraphNode[],
  edges: GraphEdge[],
  activeSlug: string,
  ego: EgocentricGraphInfo,
  existingNodes?: Map<string, SimNode>,
  linkDistance = 150
): SimNode[] {
  const hop1Count = ego.hopCounts.get(1) ?? 0;
  const r1 = getEgocentricRingRadius(1, hop1Count, linkDistance);
  const r2 = getEgocentricRingRadius(2, hop1Count, linkDistance);

  const prereqSlugs: string[] = [];
  const dependentSlugs: string[] = [];
  const relatedSlugs: string[] = [];
  const outerNodes: GraphNode[] = [];

  for (const n of nodes) {
    if (n.slug === activeSlug) continue;
    if (existingNodes?.has(n.slug)) continue;
    const hop = ego.hopBySlug.get(n.slug) ?? 2;
    const role = ego.roleBySlug.get(n.slug) ?? "hop2";
    if (hop === 1) {
      if (role === "prerequisite") prereqSlugs.push(n.slug);
      else if (role === "dependent") dependentSlugs.push(n.slug);
      else relatedSlugs.push(n.slug);
    } else {
      outerNodes.push(n);
    }
  }

  const seededPos = new Map<string, { x: number; y: number }>();
  seededPos.set(activeSlug, { x: 0, y: 0 });

  if (existingNodes) {
    for (const [slug, prev] of existingNodes.entries()) {
      if (prev.x !== undefined && prev.y !== undefined) {
        seededPos.set(slug, { x: prev.x, y: prev.y });
      }
    }
  }

  const prereqAngles = fanAnglesAround(Math.PI, prereqSlugs.length, Math.PI * 0.72);
  prereqSlugs.forEach((slug, i) => {
    seededPos.set(slug, { x: Math.cos(prereqAngles[i]) * r1, y: Math.sin(prereqAngles[i]) * r1 });
  });

  const depAngles = fanAnglesAround(0, dependentSlugs.length, Math.PI * 0.72);
  dependentSlugs.forEach((slug, i) => {
    seededPos.set(slug, { x: Math.cos(depAngles[i]) * r1, y: Math.sin(depAngles[i]) * r1 });
  });

  if (relatedSlugs.length > 0) {
    const hasDirectional =
      prereqSlugs.length > 0 ||
      dependentSlugs.length > 0 ||
      Array.from(ego.roleBySlug.values()).some((r) => r === "prerequisite" || r === "dependent");

    if (!hasDirectional) {
      relatedSlugs.forEach((slug, i) => {
        const theta = -Math.PI / 2 + (i / relatedSlugs.length) * Math.PI * 2;
        seededPos.set(slug, { x: Math.cos(theta) * r1, y: Math.sin(theta) * r1 });
      });
    } else {
      const topGroup = relatedSlugs.filter((_, i) => i % 2 === 0);
      const bottomGroup = relatedSlugs.filter((_, i) => i % 2 === 1);
      const topAngles = fanAnglesAround(-Math.PI / 2, topGroup.length, Math.PI * 0.56);
      const bottomAngles = fanAnglesAround(Math.PI / 2, bottomGroup.length, Math.PI * 0.56);
      topGroup.forEach((slug, i) => {
        seededPos.set(slug, { x: Math.cos(topAngles[i]) * r1, y: Math.sin(topAngles[i]) * r1 });
      });
      bottomGroup.forEach((slug, i) => {
        seededPos.set(slug, {
          x: Math.cos(bottomAngles[i]) * r1,
          y: Math.sin(bottomAngles[i]) * r1,
        });
      });
    }
  }

  const adj = new Map<string, string[]>();
  for (const e of edges) {
    if (!adj.has(e.source)) adj.set(e.source, []);
    if (!adj.has(e.target)) adj.set(e.target, []);
    adj.get(e.source)!.push(e.target);
    adj.get(e.target)!.push(e.source);
  }

  const parentFanCount = new Map<string, number>();
  outerNodes.forEach((n, idx) => {
    const hop = ego.hopBySlug.get(n.slug) ?? 2;
    const radius = getEgocentricRingRadius(hop, hop1Count, linkDistance) || r2;
    const neighbors = adj.get(n.slug) ?? [];
    const anchorParent = neighbors.find((nb) => seededPos.has(nb) && nb !== activeSlug);
    let theta: number;
    if (anchorParent) {
      const p = seededPos.get(anchorParent)!;
      const baseAngle = Math.atan2(p.y, p.x);
      const count = parentFanCount.get(anchorParent) ?? 0;
      parentFanCount.set(anchorParent, count + 1);
      const sign = count % 2 === 0 ? 1 : -1;
      const offset = count === 0 ? 0 : Math.ceil(count / 2) * 0.28 * sign;
      theta = baseAngle + offset;
    } else {
      theta = (idx * 2.39996) % (Math.PI * 2);
    }
    seededPos.set(n.slug, { x: Math.cos(theta) * radius, y: Math.sin(theta) * radius });
  });

  return nodes.map((n) => {
    const prev = existingNodes?.get(n.slug);
    if (prev && prev.x !== undefined && prev.y !== undefined) {
      return {
        ...n,
        x: prev.x,
        y: prev.y,
        vx: prev.vx ?? 0,
        vy: prev.vy ?? 0,
        fx: prev.fx ?? null,
        fy: prev.fy ?? null,
      };
    }
    const pos = seededPos.get(n.slug) ?? { x: 0, y: 0 };
    return { ...n, x: pos.x, y: pos.y, vx: 0, vy: 0 };
  });
}
