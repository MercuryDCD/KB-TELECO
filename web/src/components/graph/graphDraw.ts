import type { GraphGroupingMode, GraphSettings } from "../../store/useGraphSettings";
import {
  getNodeCommunityIds,
  resolveNodeGroupMatch,
  type EffectiveAreaGroup,
  type GraphQueryContext,
  type LocalNodeRole,
  type SimLink,
  type SimNode,
} from "./graphLayout";

export interface LabelBox {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface Point2D {
  x: number;
  y: number;
}

export interface AreaLabelInput {
  id: string;
  hullScreen: Point2D[];
  centroidScreen: Point2D;
  width: number;
  height: number;
  prevScreen?: Point2D;
}

export interface AreaLabelPlacement {
  id: string;
  cx: number;
  cy: number;
  box: LabelBox;
}

function truncateLabel(title: string, maxLen: number): string {
  if (title.length <= maxLen) return title;
  const cut = title.slice(0, Math.max(4, maxLen - 1));
  const lastSpace = cut.lastIndexOf(" ");
  const clean = lastSpace >= maxLen * 0.55 ? cut.slice(0, lastSpace) : cut;
  return `${clean.trimEnd()}…`;
}

/**
 * Wrap a label into multiple lines when its measured width exceeds maxWidth,
 * breaking on whitespace first and splitting oversized tokens only as a fallback.
 */
export function wrapLabelLines(
  text: string,
  maxWidth: number,
  measureWidth: (s: string) => number
): string[] {
  const trimmed = text.trim();
  if (!trimmed || maxWidth <= 0) return trimmed ? [trimmed] : [""];
  if (measureWidth(trimmed) <= maxWidth) return [trimmed];

  const words = trimmed.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  const pushOversizedWord = (word: string) => {
    let chunk = "";
    for (const ch of word) {
      const candidate = chunk + ch;
      if (chunk && measureWidth(candidate) > maxWidth) {
        lines.push(chunk);
        chunk = ch;
      } else {
        chunk = candidate;
      }
    }
    if (chunk) current = chunk;
  };

  for (const word of words) {
    if (!current) {
      if (measureWidth(word) <= maxWidth) {
        current = word;
      } else {
        pushOversizedWord(word);
      }
      continue;
    }

    const candidate = `${current} ${word}`;
    if (measureWidth(candidate) <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = "";
      if (measureWidth(word) <= maxWidth) {
        current = word;
      } else {
        pushOversizedWord(word);
      }
    }
  }

  if (current) lines.push(current);
  return lines.length > 0 ? lines : [trimmed];
}

function boxesOverlap(a: LabelBox, b: LabelBox): boolean {
  return !(a.x2 < b.x1 || a.x1 > b.x2 || a.y2 < b.y1 || a.y1 > b.y2);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function parseHexRgb(hex: string): [number, number, number] | null {
  const clean = hex.replace("#", "").trim();
  if (clean.length === 3) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16),
    ];
  }
  if (clean.length === 6) {
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  }
  return null;
}

function hexToRgba(hex: string, alpha: number): string {
  const rgb = parseHexRgb(hex);
  if (!rgb) return `rgba(148, 163, 184, ${alpha})`;
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
}

function colorWithAlpha(color: string, alpha: number): string {
  const a = Math.max(0, Math.min(1, alpha));
  const trimmed = color.trim();
  if (trimmed.startsWith("#")) return hexToRgba(trimmed, a);
  const rgbMatch = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*[\d.]+)?\s*\)$/i.exec(
    trimmed
  );
  if (rgbMatch) {
    return `rgba(${rgbMatch[1]}, ${rgbMatch[2]}, ${rgbMatch[3]}, ${a})`;
  }
  return trimmed;
}

/** Darken vivid area colors when drawn as text on light canvases for legible contrast. */
function hullLabelColor(hex: string, isDark: boolean): string {
  if (isDark) return hexToRgba(hex, 0.92);
  const rgb = parseHexRgb(hex);
  if (!rgb) return "rgba(18, 32, 43, 0.92)";
  const mix = 0.48;
  const r = Math.round(rgb[0] * (1 - mix) + 15 * mix);
  const g = Math.round(rgb[1] * (1 - mix) + 23 * mix);
  const b = Math.round(rgb[2] * (1 - mix) + 42 * mix);
  return `rgba(${r}, ${g}, ${b}, 0.96)`;
}

/** Andrew's monotone chain convex hull in O(n log n). */
function convexHull(points: Point2D[]): Point2D[] {
  if (points.length <= 2) return points;
  const sorted = [...points].sort((a, b) => (a.x === b.x ? a.y - b.y : a.x - b.x));
  const cross = (o: Point2D, a: Point2D, b: Point2D) =>
    (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);

  const lower: Point2D[] = [];
  for (const p of sorted) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }

  const upper: Point2D[] = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const p = sorted[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }

  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

function rayIntersectConvexHull(origin: Point2D, dir: Point2D, hull: Point2D[]): Point2D {
  let bestT = Infinity;
  for (let i = 0; i < hull.length; i++) {
    const a = hull[i];
    const b = hull[(i + 1) % hull.length];
    const ex = b.x - a.x;
    const ey = b.y - a.y;
    const denom = dir.x * ey - dir.y * ex;
    if (Math.abs(denom) < 1e-6) continue;
    const qx = a.x - origin.x;
    const qy = a.y - origin.y;
    const t = (qx * ey - qy * ex) / denom;
    const u = (qx * dir.y - qy * dir.x) / denom;
    if (t >= 0 && u >= -1e-4 && u <= 1 + 1e-4 && t < bestT) {
      bestT = t;
    }
  }
  if (Number.isFinite(bestT)) {
    return { x: origin.x + dir.x * bestT, y: origin.y + dir.y * bestT };
  }
  let bestPt = hull[0];
  let bestDot = -Infinity;
  for (const p of hull) {
    const d = (p.x - origin.x) * dir.x + (p.y - origin.y) * dir.y;
    if (d > bestDot) {
      bestDot = d;
      bestPt = p;
    }
  }
  return bestPt;
}

function pointInConvexHull(pt: Point2D, hull: Point2D[]): boolean {
  if (hull.length < 3) return false;
  let pos = 0;
  let neg = 0;
  for (let i = 0; i < hull.length; i++) {
    const a = hull[i];
    const b = hull[(i + 1) % hull.length];
    const cross = (b.x - a.x) * (pt.y - a.y) - (b.y - a.y) * (pt.x - a.x);
    if (cross > 1e-4) pos++;
    else if (cross < -1e-4) neg++;
    if (pos > 0 && neg > 0) return false;
  }
  return true;
}

function makeLabelBox(cx: number, cy: number, width: number, height: number): LabelBox {
  return {
    x1: cx - width / 2,
    y1: cy - height / 2,
    x2: cx + width / 2,
    y2: cy + height / 2,
  };
}

/**
 * Resolve screen-space positions for area/subarea labels so overlapping hulls
 * push their titles toward clear outer edges and never touch or overlap.
 */
export function resolveAreaLabelPlacements(
  items: AreaLabelInput[],
  minGapX = 18,
  minGapY = 12
): AreaLabelPlacement[] {
  if (items.length === 0) return [];

  const globalCx =
    items.reduce((acc, item) => acc + item.centroidScreen.x, 0) / items.length;
  const globalCy =
    items.reduce((acc, item) => acc + item.centroidScreen.y, 0) / items.length;

  const angleSteps = 16;
  const hullOffset = 10;
  const placed: Array<AreaLabelPlacement & { width: number; height: number }> = [];

  for (const item of items) {
    const outDx = item.centroidScreen.x - globalCx;
    const outDy = item.centroidScreen.y - globalCy;
    const outLen = Math.hypot(outDx, outDy);
    const ux = outLen > 1e-3 ? outDx / outLen : 0;
    const uy = outLen > 1e-3 ? outDy / outLen : -1;

    let bestScore = Infinity;
    let bestCx = item.centroidScreen.x;
    let bestCy = item.centroidScreen.y;
    let bestBox = makeLabelBox(bestCx, bestCy, item.width, item.height);

    for (let k = 0; k < angleSteps; k++) {
      const theta = -Math.PI / 2 + (k / angleSteps) * Math.PI * 2;
      const dx = Math.cos(theta);
      const dy = Math.sin(theta);
      const edgePt = rayIntersectConvexHull(item.centroidScreen, { x: dx, y: dy }, item.hullScreen);
      const cx = edgePt.x + dx * (hullOffset + item.width / 2);
      const cy = edgePt.y + dy * (hullOffset + item.height / 2);
      const box = makeLabelBox(cx, cy, item.width, item.height);

      let score = 0;

      for (const prev of placed) {
        const ox = Math.max(
          0,
          Math.min(box.x2 + minGapX / 2, prev.box.x2 + minGapX / 2) -
            Math.max(box.x1 - minGapX / 2, prev.box.x1 - minGapX / 2)
        );
        const oy = Math.max(
          0,
          Math.min(box.y2 + minGapY / 2, prev.box.y2 + minGapY / 2) -
            Math.max(box.y1 - minGapY / 2, prev.box.y1 - minGapY / 2)
        );
        if (ox > 0 && oy > 0) {
          score += 100_000 + ox * oy * 10;
        } else {
          const gapX = Math.max(0, Math.max(box.x1 - prev.box.x2, prev.box.x1 - box.x2));
          const gapY = Math.max(0, Math.max(box.y1 - prev.box.y2, prev.box.y1 - box.y2));
          const edgeDist = Math.hypot(gapX, gapY);
          if (edgeDist < 32) {
            score += (32 - edgeDist) * 20;
          }
        }
      }

      for (const other of items) {
        if (other.id === item.id) continue;
        const probes = [
          { x: cx, y: cy },
          { x: box.x1 + 6, y: cy },
          { x: box.x2 - 6, y: cy },
        ];
        for (const pt of probes) {
          if (pointInConvexHull(pt, other.hullScreen)) {
            score += 450;
          }
        }
      }

      if (items.length > 1 && outLen > 1e-3) {
        score += (1 - (dx * ux + dy * uy)) * 55;
      }
      score += (1 + dy) * 24;

      if (item.prevScreen) {
        score += Math.min(90, Math.hypot(cx - item.prevScreen.x, cy - item.prevScreen.y) * 0.25);
      }

      if (score < bestScore) {
        bestScore = score;
        bestCx = cx;
        bestCy = cy;
        bestBox = box;
      }
    }

    placed.push({
      id: item.id,
      cx: bestCx,
      cy: bestCy,
      box: bestBox,
      width: item.width,
      height: item.height,
    });
  }

  // Final deterministic separation pass so crowded clusters never touch or overlap
  for (let iter = 0; iter < 20; iter++) {
    let moved = false;
    for (let i = 0; i < placed.length; i++) {
      for (let j = i + 1; j < placed.length; j++) {
        const a = placed[i];
        const b = placed[j];
        const ox =
          Math.min(a.box.x2 + minGapX / 2, b.box.x2 + minGapX / 2) -
          Math.max(a.box.x1 - minGapX / 2, b.box.x1 - minGapX / 2);
        const oy =
          Math.min(a.box.y2 + minGapY / 2, b.box.y2 + minGapY / 2) -
          Math.max(a.box.y1 - minGapY / 2, b.box.y1 - minGapY / 2);
        if (ox > 0 && oy > 0) {
          moved = true;
          if (ox < oy) {
            const dir = a.cx === b.cx ? (i < j ? -1 : 1) : Math.sign(a.cx - b.cx);
            const delta = dir * (ox / 2 + 0.5);
            a.cx += delta;
            b.cx -= delta;
          } else {
            const dir = a.cy === b.cy ? (i < j ? -1 : 1) : Math.sign(a.cy - b.cy);
            const delta = dir * (oy / 2 + 0.5);
            a.cy += delta;
            b.cy -= delta;
          }
          a.box = makeLabelBox(a.cx, a.cy, a.width, a.height);
          b.box = makeLabelBox(b.cx, b.cy, b.width, b.height);
        }
      }
    }
    if (!moved) break;
  }

  return placed.map(({ id, cx, cy, box }) => ({ id, cx, cy, box }));
}

export interface GraphPalette {
  edgePrereq: string;
  edgePrereqDim: string;
  edgeLink: string;
  edgeLinkDim: string;
  rolePrereq: string;
  roleDependent: string;
  roleRelated: string;
  nodeHalo: string;
  nodeStroke: string;
  nodeStrokeActive: string;
  labelBg: string;
  labelBorder: string;
  labelOutline: string;
  labelText: string;
  areaOutline: string;
  accentFallback: string;
  font: string;
}

let cachedPaletteKey = "";
let cachedPalette: GraphPalette | null = null;

function resolveGraphPalette(isDark: boolean): GraphPalette {
  const docEl = typeof document !== "undefined" ? document.documentElement : null;
  const domTheme = docEl?.dataset.theme;
  const expectedTheme = isDark ? "dark" : "light";
  const matchesDom = !domTheme || domTheme === expectedTheme;
  const key = `${expectedTheme}:${docEl?.dataset.style || "classic"}`;
  if (matchesDom && cachedPalette && cachedPaletteKey === key) return cachedPalette;

  const styles = docEl && typeof getComputedStyle === "function" ? getComputedStyle(docEl) : null;
  const readVar = (name: string, fallback: string) => {
    const val = styles?.getPropertyValue(name).trim();
    return val || fallback;
  };

  const resolved: GraphPalette = {
    edgePrereq: readVar(
      "--graph-edge-prereq",
      isDark ? "rgba(148, 163, 184, 0.72)" : "rgba(71, 85, 105, 0.65)"
    ),
    edgePrereqDim: readVar(
      "--graph-edge-prereq-dim",
      isDark ? "rgba(148, 163, 184, 0.13)" : "rgba(71, 85, 105, 0.13)"
    ),
    edgeLink: readVar(
      "--graph-edge-link",
      isDark ? "rgba(148, 163, 184, 0.42)" : "rgba(100, 116, 139, 0.36)"
    ),
    edgeLinkDim: readVar(
      "--graph-edge-link-dim",
      isDark ? "rgba(148, 163, 184, 0.08)" : "rgba(100, 116, 139, 0.08)"
    ),
    rolePrereq: readVar("--graph-role-prereq", isDark ? "#fbbf24" : "#b45309"),
    roleDependent: readVar("--graph-role-dependent", isDark ? "#38bdf8" : "#0284c7"),
    roleRelated: readVar(
      "--graph-role-related",
      isDark ? "rgba(148, 163, 184, 0.72)" : "rgba(71, 85, 105, 0.7)"
    ),
    nodeHalo: readVar(
      "--graph-node-halo",
      isDark ? "rgba(255, 255, 255, 0.16)" : "rgba(15, 23, 42, 0.12)"
    ),
    nodeStroke: readVar("--graph-node-stroke", isDark ? "#0d1117" : "#ffffff"),
    nodeStrokeActive: readVar("--graph-node-stroke-active", isDark ? "#ffffff" : "#0f172a"),
    labelBg: readVar(
      "--graph-label-bg",
      isDark ? "rgba(22, 27, 34, 0.94)" : "rgba(255, 255, 255, 0.95)"
    ),
    labelBorder: readVar(
      "--graph-label-border",
      isDark ? "rgba(148, 163, 184, 0.35)" : "rgba(15, 23, 42, 0.2)"
    ),
    labelOutline: readVar(
      "--graph-label-outline",
      isDark ? "rgba(13, 17, 23, 0.88)" : "rgba(255, 255, 255, 0.92)"
    ),
    labelText: readVar("--graph-label-text", isDark ? "#e6edf3" : "#1f2328"),
    areaOutline: readVar(
      "--graph-area-outline",
      isDark ? "rgba(13, 17, 23, 0.85)" : "rgba(255, 255, 255, 0.9)"
    ),
    accentFallback: readVar("--accent", isDark ? "#38bdf8" : "#0284c7"),
    font: readVar("--graph-font", "Inter, system-ui, -apple-system, sans-serif"),
  };

  if (matchesDom) {
    cachedPaletteKey = key;
    cachedPalette = resolved;
  }
  return resolved;
}

export interface HullGeometryEntry {
  areaGroup: EffectiveAreaGroup;
  hullWorld: Point2D[];
  centroidWorld: Point2D;
}

export interface HullGeometryCache {
  key: string;
  nodeSnapshot: Map<string, Point2D>;
  hulls: HullGeometryEntry[];
}

export interface LabelVisualState {
  alpha: number;
  box?: LabelBox;
  text?: string;
}

function isHullCacheValid(
  cache: HullGeometryCache | undefined,
  key: string,
  simNodes: SimNode[]
): boolean {
  if (!cache || cache.key !== key || cache.nodeSnapshot.size !== simNodes.length) {
    return false;
  }
  const thresholdSq = 1.4 * 1.4;
  for (const n of simNodes) {
    if (n.x === undefined || n.y === undefined) continue;
    const prev = cache.nodeSnapshot.get(n.slug);
    if (!prev) return false;
    const dx = n.x - prev.x;
    const dy = n.y - prev.y;
    if (dx * dx + dy * dy > thresholdSq) return false;
  }
  return true;
}

export function shouldIncludeSecondaryInHulls(
  settings: GraphSettings,
  groupingMode: GraphGroupingMode
): boolean {
  return groupingMode === "subject"
    ? settings.includeSecondaryInSubjectHulls ?? true
    : settings.includeSecondaryInHulls;
}

function buildAreaHulls(
  simNodes: SimNode[],
  areas: EffectiveAreaGroup[],
  settings: GraphSettings,
  groupingMode: GraphGroupingMode
): HullGeometryEntry[] {
  const byArea = new Map<string, Point2D[]>();
  const includeSecondary = shouldIncludeSecondaryInHulls(settings, groupingMode);
  for (const n of simNodes) {
    if (n.x === undefined || n.y === undefined) continue;
    const allIds = getNodeCommunityIds(n, groupingMode);
    const nodeAreas = includeSecondary ? allIds : allIds.slice(0, 1);
    for (const areaId of nodeAreas) {
      if (!byArea.has(areaId)) byArea.set(areaId, []);
      byArea.get(areaId)!.push({ x: n.x, y: n.y });
    }
  }

  const pad = settings.areaHullPadding;
  const ringSamples = 16;
  const entries: HullGeometryEntry[] = [];

  for (const areaGroup of areas) {
    if (!areaGroup.showHull) continue;
    const pts = byArea.get(areaGroup.area);
    if (!pts || pts.length < 2) continue;

    // Sample points around each member node so even 2-node/collinear groups form smooth Venn capsules
    const paddedSamples: Point2D[] = [];
    let sumX = 0;
    let sumY = 0;
    for (const p of pts) {
      sumX += p.x;
      sumY += p.y;
      for (let i = 0; i < ringSamples; i++) {
        const theta = (i / ringSamples) * Math.PI * 2;
        paddedSamples.push({
          x: p.x + Math.cos(theta) * pad,
          y: p.y + Math.sin(theta) * pad,
        });
      }
    }

    const hull = convexHull(paddedSamples);
    if (hull.length < 3) continue;

    entries.push({
      areaGroup,
      hullWorld: hull,
      centroidWorld: { x: sumX / pts.length, y: sumY / pts.length },
    });
  }

  return entries;
}

function drawAreaOverlapHulls(
  ctx: CanvasRenderingContext2D,
  simNodes: SimNode[],
  areas: EffectiveAreaGroup[],
  transform: { x: number; y: number; k: number },
  dpr: number,
  isDark: boolean,
  palette: GraphPalette,
  settings: GraphSettings,
  groupingMode: GraphGroupingMode,
  focusedCommunityId?: string,
  hullLabelCache?: Map<string, Point2D>,
  hullGeometryCache?: HullGeometryCache
) {
  const areaSig = areas
    .map((a) => `${a.area}:${a.showHull ? 1 : 0}:${a.color}:${a.label}`)
    .join("|");
  const includeSecondary = shouldIncludeSecondaryInHulls(settings, groupingMode);
  const cacheKey = `${groupingMode}:${includeSecondary ? 1 : 0}:${settings.areaHullPadding}:${areaSig}`;

  let pendingHulls: HullGeometryEntry[];
  if (hullGeometryCache && isHullCacheValid(hullGeometryCache, cacheKey, simNodes)) {
    pendingHulls = hullGeometryCache.hulls;
  } else {
    pendingHulls = buildAreaHulls(simNodes, areas, settings, groupingMode);
    if (hullGeometryCache) {
      hullGeometryCache.key = cacheKey;
      hullGeometryCache.hulls = pendingHulls;
      hullGeometryCache.nodeSnapshot.clear();
      for (const n of simNodes) {
        if (n.x !== undefined && n.y !== undefined) {
          hullGeometryCache.nodeSnapshot.set(n.slug, { x: n.x, y: n.y });
        }
      }
    }
  }

  const hasCommunityFocus = Boolean(
    focusedCommunityId && pendingHulls.some((h) => h.areaGroup.area === focusedCommunityId)
  );
  const baseFillAlpha = isDark
    ? settings.areaHullOpacity
    : Math.min(0.35, settings.areaHullOpacity * 1.12);
  const borderLineWidth = 1.25 / Math.sqrt(transform.k);
  const borderDash =
    settings.areaHullBorder === "dashed"
      ? [5 / transform.k, 4 / transformKOrOne(transform.k)]
      : [];

  ctx.save();
  for (const { areaGroup, hullWorld: hull } of pendingHulls) {
    const isFocusedHull = !hasCommunityFocus || areaGroup.area === focusedCommunityId;
    const fillMult = hasCommunityFocus ? (isFocusedHull ? 1.45 : 0.25) : 1;
    const strokeAlpha = hasCommunityFocus
      ? isFocusedHull
        ? isDark
          ? 0.54
          : 0.62
        : 0.1
      : isDark
      ? 0.36
      : 0.44;

    ctx.beginPath();
    const firstMidX = (hull[hull.length - 1].x + hull[0].x) / 2;
    const firstMidY = (hull[hull.length - 1].y + hull[0].y) / 2;
    ctx.moveTo(firstMidX, firstMidY);
    for (let i = 0; i < hull.length; i++) {
      const curr = hull[i];
      const next = hull[(i + 1) % hull.length];
      const midX = (curr.x + next.x) / 2;
      const midY = (curr.y + next.y) / 2;
      ctx.quadraticCurveTo(curr.x, curr.y, midX, midY);
    }
    ctx.closePath();

    if (settings.areaHullOpacity > 0) {
      ctx.fillStyle = hexToRgba(areaGroup.color, Math.min(0.42, baseFillAlpha * fillMult));
      ctx.fill();
    }

    if (settings.areaHullBorder !== "none") {
      ctx.lineWidth = isFocusedHull && hasCommunityFocus ? borderLineWidth * 1.35 : borderLineWidth;
      ctx.setLineDash(borderDash);
      ctx.strokeStyle = hexToRgba(areaGroup.color, strokeAlpha);
      ctx.stroke();
    }
  }
  ctx.restore();

  if (settings.showAreaLabels && pendingHulls.length > 0) {
    const fontSize = settings.areaLabelSize;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = `600 ${fontSize}px ${palette.font}`;

    const toScreen = (pt: Point2D): Point2D => ({
      x: pt.x * transform.k + transform.x,
      y: pt.y * transform.k + transform.y,
    });

    const inputs: AreaLabelInput[] = pendingHulls.map(({ areaGroup, hullWorld, centroidWorld }) => {
      const prevWorld = hullLabelCache?.get(areaGroup.area);
      return {
        id: areaGroup.area,
        hullScreen: hullWorld.map(toScreen),
        centroidScreen: toScreen(centroidWorld),
        width: ctx.measureText(areaGroup.label).width + 8,
        height: fontSize + 4,
        prevScreen: prevWorld ? toScreen(prevWorld) : undefined,
      };
    });

    const placements = resolveAreaLabelPlacements(inputs);
    const byId = new Map(pendingHulls.map((h) => [h.areaGroup.area, h.areaGroup]));

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = palette.areaOutline;
    ctx.shadowBlur = 6;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    for (const p of placements) {
      const group = byId.get(p.id);
      if (!group) continue;
      if (hullLabelCache) {
        hullLabelCache.set(p.id, {
          x: (p.cx - transform.x) / transform.k,
          y: (p.cy - transform.y) / transform.k,
        });
      }
      ctx.globalAlpha = hasCommunityFocus && p.id !== focusedCommunityId ? 0.28 : 1;
      ctx.fillStyle = hullLabelColor(group.color, isDark);
      ctx.fillText(group.label, p.cx, p.cy);
    }
    ctx.restore();
  }
}

function transformKOrOne(k: number): number {
  return k > 0 ? k : 1;
}

export interface GraphHighlightFocus {
  primarySlugs: Set<string>;
  includeConnectedEdges: boolean;
  communityId?: string;
}

export interface DrawGraphParams {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  dpr: number;
  transform: { x: number; y: number; k: number };
  simNodes: SimNode[];
  simLinks: SimLink[];
  areas: EffectiveAreaGroup[];
  areaColor: Map<string, string>;
  neighbors: Map<string, Set<string>>;
  hoveredSlug: string | null;
  activeSlug: string | null;
  compact: boolean;
  isDark: boolean;
  settings: GraphSettings;
  nodeRadius: (n: SimNode) => number;
  groupingMode?: GraphGroupingMode;
  queryContext?: GraphQueryContext;
  highlightFocus?: GraphHighlightFocus | null;
  hullLabelCache?: Map<string, Point2D>;
  hullGeometryCache?: HullGeometryCache;
  labelStateCache?: Map<string, LabelVisualState>;
  localRoles?: Map<string, LocalNodeRole>;
  reducedMotion?: boolean;
}

export function drawGraphFrame({
  ctx,
  width,
  height,
  dpr,
  transform,
  simNodes,
  simLinks,
  areas,
  areaColor,
  neighbors,
  hoveredSlug,
  activeSlug,
  compact,
  isDark,
  settings,
  nodeRadius,
  groupingMode = "area",
  queryContext,
  highlightFocus = null,
  hullLabelCache,
  hullGeometryCache,
  labelStateCache,
  localRoles,
  reducedMotion = false,
}: DrawGraphParams): boolean {
  let hasAnimatingLabels = false;
  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  ctx.translate(transform.x, transform.y);
  ctx.scale(transform.k, transform.k);

  const effectiveMode: GraphGroupingMode = compact ? "area" : groupingMode;
  const activeFocus = !compact && !hoveredSlug ? highlightFocus : null;
  const focusSlug = hoveredSlug || (compact ? activeSlug : null);
  const focusNeighbors = focusSlug ? neighbors.get(focusSlug) : null;
  const palette = resolveGraphPalette(isDark);

  const externalNeighborSet = new Set<string>();
  if (activeFocus?.includeConnectedEdges) {
    for (const slug of activeFocus.primarySlugs) {
      const nbs = neighbors.get(slug);
      if (!nbs) continue;
      for (const nb of nbs) {
        if (!activeFocus.primarySlugs.has(nb)) externalNeighborSet.add(nb);
      }
    }
  }

  // 0. Draw overlapping community regions (Venn hulls) in global view when enabled
  if (!compact && settings.showAreaHulls) {
    drawAreaOverlapHulls(
      ctx,
      simNodes,
      areas,
      transform,
      dpr,
      isDark,
      palette,
      settings,
      effectiveMode,
      activeFocus?.communityId,
      hullLabelCache,
      hullGeometryCache
    );
  }

  // 1. Draw edges batched by style bucket
  type PositionedLink = { s: SimNode; t: SimNode };
  const prereqActive: PositionedLink[] = [];
  const prereqInActive: PositionedLink[] = [];
  const prereqOutActive: PositionedLink[] = [];
  const prereqDim: PositionedLink[] = [];
  const linkActive: PositionedLink[] = [];
  const linkRelatedActive: PositionedLink[] = [];
  const linkDim: PositionedLink[] = [];
  const useLocalRoles = Boolean(compact && activeSlug && localRoles);

  for (const link of simLinks) {
    const s = link.source as SimNode;
    const t = link.target as SimNode;
    if (s.x === undefined || nCoordInvalid(s.y) || t.x === undefined || nCoordInvalid(t.y)) {
      continue;
    }
    let isConnected: boolean;
    if (focusSlug) {
      isConnected = s.slug === focusSlug || t.slug === focusSlug;
    } else if (activeFocus) {
      const sIn = activeFocus.primarySlugs.has(s.slug);
      const tIn = activeFocus.primarySlugs.has(t.slug);
      isConnected =
        activeFocus.includeConnectedEdges || activeFocus.primarySlugs.size <= 2
          ? sIn || tIn
          : sIn && tIn;
    } else {
      isConnected = true;
    }
    if (link.type === "prerequisite") {
      if (!isConnected) {
        prereqDim.push({ s, t });
      } else if (useLocalRoles && t.slug === activeSlug) {
        prereqInActive.push({ s, t });
      } else if (useLocalRoles && s.slug === activeSlug) {
        prereqOutActive.push({ s, t });
      } else {
        prereqActive.push({ s, t });
      }
    } else if (!isConnected) {
      linkDim.push({ s, t });
    } else if (useLocalRoles && (s.slug === activeSlug || t.slug === activeSlug)) {
      linkRelatedActive.push({ s, t });
    } else {
      linkActive.push({ s, t });
    }
  }

  const thick = settings.linkThickness;
  const wikilinkAlpha = settings.wikilinkOpacity ?? 0.15;
  const sqrtK = Math.sqrt(transformKOrOne(transform.k));
  const strokeEdgeBucket = (
    bucket: PositionedLink[],
    strokeStyle: string,
    lineWidth: number,
    dash: number[]
  ) => {
    if (bucket.length === 0) return;
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.setLineDash(dash);
    ctx.beginPath();
    for (const { s, t } of bucket) {
      ctx.moveTo(s.x!, s.y!);
      ctx.lineTo(t.x!, t.y!);
    }
    ctx.stroke();
  };

  const linkDash = [4 / transformKOrOne(transform.k), 3 / transformKOrOne(transform.k)];
  if (wikilinkAlpha > 0) {
    strokeEdgeBucket(
      linkDim,
      colorWithAlpha(palette.edgeLinkDim, wikilinkAlpha * 0.22),
      (1 * thick) / sqrtK,
      linkDash
    );
  }
  strokeEdgeBucket(prereqDim, palette.edgePrereqDim, (0.95 * thick) / sqrtK, []);
  if (wikilinkAlpha > 0) {
    strokeEdgeBucket(
      linkActive,
      colorWithAlpha(palette.edgeLink, wikilinkAlpha),
      (1 * thick) / sqrtK,
      linkDash
    );
  }
  strokeEdgeBucket(prereqActive, palette.edgePrereq, (1.45 * thick) / sqrtK, []);
  if (wikilinkAlpha > 0) {
    strokeEdgeBucket(
      linkRelatedActive,
      colorWithAlpha(palette.roleRelated, Math.min(1, wikilinkAlpha * 1.65)),
      (1.15 * thick) / sqrtK,
      linkDash
    );
  }
  strokeEdgeBucket(prereqInActive, palette.rolePrereq, (1.65 * thick) / sqrtK, []);
  strokeEdgeBucket(prereqOutActive, palette.roleDependent, (1.65 * thick) / sqrtK, []);
  ctx.setLineDash([]);

  if (settings.showArrows) {
    const headLen = ((compact ? 5.8 : 7.2) * Math.sqrt(thick)) / sqrtK;
    const drawArrowBucket = (bucket: PositionedLink[], fillStyle: string) => {
      if (bucket.length === 0) return;
      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      for (const { s, t } of bucket) {
        const dx = t.x! - s.x!;
        const dy = t.y! - s.y!;
        const dist = Math.hypot(dx, dy);
        if (dist <= 1) continue;
        const targetR = nodeRadius(t) + (useLocalRoles && t.slug !== activeSlug ? 4.5 : 3);
        const ax = t.x! - (dx / dist) * targetR;
        const ay = t.y! - (dy / dist) * targetR;
        const angle = Math.atan2(dy, dx);
        ctx.moveTo(ax, ay);
        ctx.lineTo(
          ax - headLen * Math.cos(angle - Math.PI / 6),
          ay - headLen * Math.sin(angle - Math.PI / 6)
        );
        ctx.lineTo(
          ax - headLen * Math.cos(angle + Math.PI / 6),
          ay - headLen * Math.sin(angle + Math.PI / 6)
        );
        ctx.closePath();
      }
      ctx.fill();
    };
    drawArrowBucket(prereqDim, palette.edgePrereqDim);
    drawArrowBucket(prereqActive, palette.edgePrereq);
    drawArrowBucket(prereqInActive, palette.rolePrereq);
    drawArrowBucket(prereqOutActive, palette.roleDependent);
  }

  // 2. Draw node circles (solid for single-community/group rule, pie sectors for multi-community)
  const resolvedColorCache = new Map<string, string[]>();
  for (const n of simNodes) {
    if (n.x === undefined || n.y === undefined) continue;
    const r = nodeRadius(n);
    const matchedGroup =
      !compact && settings.groups?.length
        ? resolveNodeGroupMatch(n, settings.groups, queryContext)
        : null;
    const nodeColors = matchedGroup
      ? [matchedGroup.color]
      : getNodeCommunityIds(n, effectiveMode).map((id) => areaColor.get(id) || "#94a3b8");
    resolvedColorCache.set(n.slug, nodeColors);
    const primaryColor = nodeColors[0] || "#94a3b8";

    const isHoverHighlighted = !focusNeighbors || focusNeighbors.has(n.slug);
    const isFocusPrimary = activeFocus ? activeFocus.primarySlugs.has(n.slug) : false;
    const isFocusNeighbor = activeFocus
      ? activeFocus.includeConnectedEdges && externalNeighborSet.has(n.slug)
      : false;
    const isActive = n.slug === activeSlug;
    const isHovered = n.slug === hoveredSlug;
    const localRole = useLocalRoles ? localRoles?.get(n.slug) : undefined;

    if (focusNeighbors) {
      ctx.globalAlpha = !isHoverHighlighted
        ? 0.2
        : localRole === "hop2" && !hoveredSlug
        ? 0.8
        : 1;
    } else if (activeFocus) {
      ctx.globalAlpha = isFocusPrimary ? 1 : isFocusNeighbor ? 0.62 : 0.14;
    } else {
      ctx.globalAlpha = localRole === "hop2" && !hoveredSlug ? 0.8 : 1;
    }

    if (
      isActive ||
      isHovered ||
      (activeFocus && isFocusPrimary && !activeFocus.includeConnectedEdges && activeFocus.primarySlugs.size <= 16)
    ) {
      ctx.beginPath();
      ctx.arc(n.x, n.y, r + 4, 0, Math.PI * 2);
      ctx.fillStyle = palette.nodeHalo;
      ctx.fill();
    }

    if (nodeColors.length <= 1) {
      ctx.beginPath();
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      ctx.fillStyle = primaryColor;
      ctx.fill();
    } else {
      const primarySweep = nodeColors.length === 2 ? Math.PI * 1.16 : Math.PI;
      const secondarySweep = (Math.PI * 2 - primarySweep) / (nodeColors.length - 1);
      let cursor = -Math.PI / 2;

      nodeColors.forEach((fill, idx) => {
        const sweep = idx === 0 ? primarySweep : secondarySweep;
        ctx.beginPath();
        ctx.moveTo(n.x!, n.y!);
        ctx.arc(n.x!, n.y!, r, cursor, cursor + sweep);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        cursor += sweep;
      });
    }

    ctx.beginPath();
    ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
    ctx.lineWidth = (isActive ? 2 : 1.2) / sqrtK;
    ctx.strokeStyle = isActive ? palette.nodeStrokeActive : palette.nodeStroke;
    ctx.stroke();

    if (localRole === "prerequisite" || localRole === "dependent" || localRole === "related") {
      ctx.beginPath();
      ctx.arc(n.x, n.y, r + 2.8 / sqrtK, 0, Math.PI * 2);
      if (localRole === "prerequisite") {
        ctx.setLineDash([]);
        ctx.lineWidth = 1.85 / sqrtK;
        ctx.strokeStyle = palette.rolePrereq;
      } else if (localRole === "dependent") {
        ctx.setLineDash([]);
        ctx.lineWidth = 1.85 / sqrtK;
        ctx.strokeStyle = palette.roleDependent;
      } else {
        ctx.setLineDash([3 / sqrtK, 2.5 / sqrtK]);
        ctx.lineWidth = 1.5 / sqrtK;
        ctx.strokeStyle = palette.roleRelated;
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  ctx.globalAlpha = 1;

  // 3. Draw labels in screen space for crispness + node-aware collision culling & anti-flicker fade
  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const nodeObstacles = simNodes
    .filter((n) => n.x !== undefined && n.y !== undefined)
    .map((n) => {
      const nx = n.x! * transform.k + transform.x;
      const ny = n.y! * transform.k + transform.y;
      const nr = nodeRadius(n) * transform.k + 4;
      return {
        slug: n.slug,
        box: { x1: nx - nr, y1: ny - nr, x2: nx + nr, y2: ny + nr },
      };
    });

  const placedBoxes: LabelBox[] = [];
  const prioritized = [...simNodes].sort((a, b) => {
    const rank = (n: SimNode) => {
      if (n.slug === hoveredSlug) return 5;
      if (n.slug === activeSlug) return 4;
      if (focusNeighbors?.has(n.slug)) return 3;
      if (activeFocus?.primarySlugs.has(n.slug)) return 2;
      if (activeFocus?.includeConnectedEdges && externalNeighborSet.has(n.slug)) return 1.5;
      return 1;
    };
    const rDiff = rank(b) - rank(a);
    if (rDiff !== 0) return rDiff;
    return b.degree - a.degree;
  });

  const fadeStart = settings.textFadeThreshold - 0.18;
  const fadeEnd = settings.textFadeThreshold + 0.15;
  const zoomProgress =
    fadeEnd > fadeStart
      ? Math.min(1, Math.max(0, (transform.k - fadeStart) / (fadeEnd - fadeStart)))
      : transform.k >= settings.textFadeThreshold
      ? 1
      : 0;

  const clampBox = (b: LabelBox): LabelBox => {
    const w = b.x2 - b.x1;
    const h = b.y2 - b.y1;
    const margin = 4;
    const x1 = Math.min(Math.max(margin, b.x1), Math.max(margin, width - w - margin));
    const y1 = Math.min(Math.max(margin, b.y1), Math.max(margin, height - h - margin));
    return { x1, y1, x2: x1 + w, y2: y1 + h };
  };

  const fitsCanvas = (b: LabelBox) =>
    b.x1 >= 4 && b.x2 <= width - 4 && b.y1 >= 4 && b.y2 <= height - 4;

  const seenSlugs = new Set<string>();

  for (const n of prioritized) {
    if (n.x === undefined || n.y === undefined) continue;
    seenSlugs.add(n.slug);
    const isHovered = n.slug === hoveredSlug;
    const isActive = n.slug === activeSlug;
    const isNeighbor = Boolean(focusNeighbors?.has(n.slug));
    const isFocusPrimary = Boolean(activeFocus?.primarySlugs.has(n.slug));
    const isFocusNeighbor = Boolean(
      activeFocus?.includeConnectedEdges && externalNeighborSet.has(n.slug)
    );
    const isHighlighted = focusNeighbors
      ? isNeighbor
      : activeFocus
      ? isFocusPrimary || isFocusNeighbor
      : true;

    const r = nodeRadius(n);
    const nx = n.x * transform.k + transform.x;
    const ny = n.y * transform.k + transform.y;
    const sr = r * transform.k;

    const isFullLabel = isHovered || isActive;
    const fontSize = isFullLabel ? (compact ? 11.5 : 12.5) : compact ? 10.5 : 11.5;
    ctx.font = `${isFullLabel ? "600" : "500"} ${fontSize}px ${palette.font}`;

    const effectiveMaxLen = compact
      ? Math.min(settings.maxLabelLength, 22)
      : settings.maxLabelLength;
    const labelText = isFullLabel ? n.title : truncateLabel(n.title, effectiveMaxLen);
    const padX = isFullLabel ? 7 : 5;
    const padY = isFullLabel ? 3 : 2;
    const maxBoxW = Math.max(48, width - 8);
    const maxContentW = Math.max(32, maxBoxW - padX * 2);
    const lines = isFullLabel
      ? wrapLabelLines(labelText, maxContentW, (s) => ctx.measureText(s).width)
      : [labelText];
    const lineHeight = Math.round(fontSize * 1.28);
    const maxLineWidth = lines.reduce(
      (maxW, line) => Math.max(maxW, ctx.measureText(line).width),
      0
    );
    const boxW = Math.min(maxLineWidth + padX * 2, maxBoxW);
    const boxH =
      lines.length <= 1
        ? fontSize + padY * 2
        : (lines.length - 1) * lineHeight + fontSize + padY * 2;

    const revealFocusLabel =
      isFocusPrimary && (!activeFocus?.includeConnectedEdges || zoomProgress > 0.02 || activeFocus.primarySlugs.size <= 24);
    let chosenBox: LabelBox | null = null;
    if (isHovered || isActive || isNeighbor || revealFocusLabel || zoomProgress > 0.02) {
      const candidates: LabelBox[] = [
        { x1: nx - boxW / 2, y1: ny + sr + 5, x2: nx + boxW / 2, y2: ny + sr + 5 + boxH },
        { x1: nx - boxW / 2, y1: ny - sr - 5 - boxH, x2: nx + boxW / 2, y2: ny - sr - 5 },
        { x1: nx + sr + 6, y1: ny - boxH / 2, x2: nx + sr + 6 + boxW, y2: ny + boxH / 2 },
        { x1: nx - sr - 6 - boxW, y1: ny - boxH / 2, x2: nx - sr - 6, y2: ny + boxH / 2 },
      ];

      const hitsNode = (b: LabelBox) =>
        nodeObstacles.some((obs) => obs.slug !== n.slug && boxesOverlap(b, obs.box));
      const hitsLabel = (b: LabelBox) => placedBoxes.some((pb) => boxesOverlap(b, pb));

      if (isHovered) {
        const preferred = fitsCanvas(candidates[0]) ? candidates[0] : candidates[1];
        chosenBox = clampBox(preferred);
      } else if (isActive) {
        chosenBox =
          candidates.find((b) => fitsCanvas(b) && !hitsLabel(b) && !hitsNode(b)) ||
          candidates.slice(0, 2).map(clampBox).find((b) => !hitsLabel(b) && !hitsNode(b)) ||
          candidates.find((b) => fitsCanvas(b) && !hitsNode(b)) ||
          clampBox(candidates[0]);
      } else if (compact || settings.preventLabelOverlap) {
        const tryBoxes = compact
          ? [...candidates, clampBox(candidates[0]), clampBox(candidates[1])]
          : candidates;
        chosenBox =
          tryBoxes.find((b) => (!compact || fitsCanvas(b)) && !hitsLabel(b) && !hitsNode(b)) ||
          null;
      } else {
        chosenBox = candidates[0];
      }
    }

    const baseAlpha =
      isHovered || isActive
        ? 1
        : isNeighbor
        ? 0.95
        : isFocusPrimary
        ? Math.max(0.88, zoomProgress * 0.95)
        : isFocusNeighbor
        ? Math.min(0.65, Math.max(0.45, zoomProgress * 0.7))
        : Math.min(0.95, zoomProgress * 0.95);
    const targetAlpha = chosenBox ? (isHighlighted ? baseAlpha : 0.1) : 0;

    let drawAlpha = targetAlpha;
    let drawBox = chosenBox;
    let drawText = labelText;

    if (labelStateCache && !reducedMotion && !isHovered && !isActive) {
      const prev = labelStateCache.get(n.slug);
      const prevAlpha = prev?.alpha ?? 0;
      const diff = targetAlpha - prevAlpha;
      if (Math.abs(diff) > 0.02) {
        drawAlpha = prevAlpha + diff * 0.28;
        hasAnimatingLabels = true;
      } else {
        drawAlpha = targetAlpha;
      }
      if (!drawBox && prev?.box && drawAlpha > 0.04) {
        drawBox = prev.box;
        drawText = prev.text || labelText;
      }
      if (drawAlpha <= 0.03 && targetAlpha === 0) {
        labelStateCache.delete(n.slug);
        continue;
      }
      labelStateCache.set(n.slug, {
        alpha: drawAlpha,
        box: drawBox || prev?.box,
        text: drawText,
      });
    } else if (!drawBox) {
      continue;
    }

    if (!drawBox || drawAlpha <= 0.02) continue;

    if (chosenBox) {
      placedBoxes.push({
        x1: chosenBox.x1 - 5,
        y1: chosenBox.y1 - 4,
        x2: chosenBox.x2 + 5,
        y2: chosenBox.y2 + 4,
      });
    }

    ctx.globalAlpha = drawAlpha;
    const drawBoxW = drawBox.x2 - drawBox.x1;
    const drawBoxH = drawBox.y2 - drawBox.y1;
    const labelCx = (drawBox.x1 + drawBox.x2) / 2;
    const labelTopY = drawBox.y1 + padY;

    if (isHovered || isActive) {
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
      drawRoundedRect(ctx, drawBox.x1, drawBox.y1, drawBoxW, drawBoxH, 5);
      ctx.fillStyle = palette.labelBg;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = isHovered
        ? resolvedColorCache.get(n.slug)?.[0] || areaColor.get(n.area) || palette.accentFallback
        : palette.labelBorder;
      ctx.stroke();
    } else {
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.lineJoin = "round";
      ctx.miterLimit = 2;
      ctx.lineWidth = compact ? 2.1 : 2.4;
      ctx.strokeStyle = colorWithAlpha(palette.labelOutline, isDark ? 0.68 : 0.76);
      ctx.shadowColor = colorWithAlpha(palette.labelOutline, 0.85);
      ctx.shadowBlur = 5;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 1;
      ctx.strokeText(drawText, labelCx, labelTopY, drawBoxW - padX * 2 + 1);
      ctx.restore();
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
    }

    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = palette.labelText;
    const drawLines = isFullLabel ? lines : [drawText];
    const maxTextW = drawBoxW - padX * 2 + 1;
    for (let i = 0; i < drawLines.length; i++) {
      ctx.fillText(drawLines[i], labelCx, labelTopY + i * lineHeight, maxTextW);
    }
  }

  if (labelStateCache) {
    for (const slug of labelStateCache.keys()) {
      if (!seenSlugs.has(slug)) labelStateCache.delete(slug);
    }
  }

  ctx.restore();
  ctx.restore();
  return hasAnimatingLabels;
}

function nCoordInvalid(val: number | undefined): val is undefined {
  return val === undefined;
}
