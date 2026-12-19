import { useCallback, useEffect, useState } from "preact/hooks";
import { readScopedStorage, writeScopedStorage } from "./storage";

export type AreaHullBorderStyle = "dashed" | "solid" | "none";
export type GraphGroupingMode = "area" | "subject" | "status";

export interface AreaOverride {
  label?: string;
  color?: string;
  showHull?: boolean;
}

export interface GraphGroupRule {
  id: string;
  query: string;
  color: string;
  enabled: boolean;
}

export interface GraphSettings {
  settingsVersion?: number;
  // Filters
  showGeneralLinks: boolean;
  showArrows: boolean;
  showOrphans: boolean;
  // Segmentation & Groups
  groupingMode: GraphGroupingMode;
  groups: GraphGroupRule[];
  // Subareas & Regions
  showAreaHulls: boolean;
  showAreaLabels: boolean;
  includeSecondaryInHulls: boolean;
  includeSecondaryInSubjectHulls: boolean;
  areaHullPadding: number;
  areaHullOpacity: number;
  areaHullBorder: AreaHullBorderStyle;
  areaLabelSize: number;
  areaSpread: number;
  areaOverrides: Record<string, AreaOverride>;
  // Display
  textFadeThreshold: number;
  maxLabelLength: number;
  preventLabelOverlap: boolean;
  nodeSizeScale: number;
  linkThickness: number;
  wikilinkOpacity: number;
  // Forces
  centerStrength: number;
  repelStrength: number;
  linkStrength: number;
  linkDistance: number;
  areaClusterStrength: number;
  collideRadius: number;
}

const CURRENT_SETTINGS_VERSION = 6;

export const DEFAULT_GRAPH_SETTINGS: GraphSettings = {
  settingsVersion: CURRENT_SETTINGS_VERSION,
  showGeneralLinks: true,
  showArrows: true,
  showOrphans: true,
  groupingMode: "area",
  groups: [],
  showAreaHulls: true,
  showAreaLabels: true,
  includeSecondaryInHulls: false,
  includeSecondaryInSubjectHulls: true,
  areaHullPadding: 28,
  areaHullOpacity: 0.06,
  areaHullBorder: "none",
  areaLabelSize: 11,
  areaSpread: 110,
  areaOverrides: {},
  textFadeThreshold: 1.6,
  maxLabelLength: 36,
  preventLabelOverlap: true,
  nodeSizeScale: 0.8,
  linkThickness: 0.8,
  wikilinkOpacity: 0.15,
  centerStrength: 0.02,
  repelStrength: 280,
  linkStrength: 0.85,
  linkDistance: 110,
  areaClusterStrength: 0.24,
  collideRadius: 24,
};

const STORAGE_SUFFIX = "graph-settings";
const LEGACY_KEY = "kb-graph-settings";
const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function sanitizeAreaBorder(raw: unknown): AreaHullBorderStyle {
  if (raw === "dashed" || raw === "solid" || raw === "none") return raw;
  return DEFAULT_GRAPH_SETTINGS.areaHullBorder;
}

function sanitizeGroupingMode(raw: unknown): GraphGroupingMode {
  if (raw === "area" || raw === "subject" || raw === "status") return raw;
  return DEFAULT_GRAPH_SETTINGS.groupingMode;
}

function sanitizeGroups(raw: unknown): GraphGroupRule[] {
  if (!Array.isArray(raw)) return [];
  const result: GraphGroupRule[] = [];
  const seenIds = new Set<string>();
  for (let i = 0; i < raw.length && result.length < 24; i++) {
    const item = raw[i];
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const obj = item as Record<string, unknown>;
    const rawId = typeof obj.id === "string" && obj.id.trim() ? obj.id.trim().slice(0, 48) : `g-${i}`;
    if (seenIds.has(rawId)) continue;
    seenIds.add(rawId);
    const query = typeof obj.query === "string" ? obj.query.slice(0, 120) : "";
    const color =
      typeof obj.color === "string" && HEX_COLOR_RE.test(obj.color.trim())
        ? obj.color.trim().toLowerCase()
        : "#38bdf8";
    const enabled = obj.enabled === undefined ? true : Boolean(obj.enabled);
    result.push({ id: rawId, query, color, enabled });
  }
  return result;
}

function sanitizeAreaOverrides(raw: unknown): Record<string, AreaOverride> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const result: Record<string, AreaOverride> = {};
  for (const [areaId, entry] of Object.entries(raw as Record<string, unknown>)) {
    if (!areaId || !entry || typeof entry !== "object" || Array.isArray(entry)) continue;
    const obj = entry as Record<string, unknown>;
    const clean: AreaOverride = {};
    if (typeof obj.label === "string") {
      const trimmed = obj.label.slice(0, 60);
      if (trimmed.trim().length > 0) clean.label = trimmed;
    }
    if (typeof obj.color === "string" && HEX_COLOR_RE.test(obj.color.trim())) {
      clean.color = obj.color.trim().toLowerCase();
    }
    if (typeof obj.showHull === "boolean") {
      clean.showHull = obj.showHull;
    }
    if (clean.label !== undefined || clean.color !== undefined || clean.showHull !== undefined) {
      result[areaId] = clean;
    }
  }
  return result;
}

function sanitizeGraphSettings(raw: Partial<GraphSettings>): GraphSettings {
  return {
    settingsVersion: CURRENT_SETTINGS_VERSION,
    showGeneralLinks: Boolean(raw.showGeneralLinks ?? DEFAULT_GRAPH_SETTINGS.showGeneralLinks),
    showArrows: Boolean(raw.showArrows ?? DEFAULT_GRAPH_SETTINGS.showArrows),
    showOrphans: Boolean(raw.showOrphans ?? DEFAULT_GRAPH_SETTINGS.showOrphans),
    groupingMode: sanitizeGroupingMode(raw.groupingMode),
    groups: sanitizeGroups(raw.groups),
    showAreaHulls: Boolean(raw.showAreaHulls ?? DEFAULT_GRAPH_SETTINGS.showAreaHulls),
    showAreaLabels: Boolean(raw.showAreaLabels ?? DEFAULT_GRAPH_SETTINGS.showAreaLabels),
    includeSecondaryInHulls: Boolean(
      raw.includeSecondaryInHulls ?? DEFAULT_GRAPH_SETTINGS.includeSecondaryInHulls
    ),
    includeSecondaryInSubjectHulls: Boolean(
      raw.includeSecondaryInSubjectHulls ?? DEFAULT_GRAPH_SETTINGS.includeSecondaryInSubjectHulls
    ),
    areaHullPadding: clamp(
      Number(raw.areaHullPadding ?? DEFAULT_GRAPH_SETTINGS.areaHullPadding),
      14,
      64
    ),
    areaHullOpacity: clamp(
      Number(raw.areaHullOpacity ?? DEFAULT_GRAPH_SETTINGS.areaHullOpacity),
      0,
      0.28
    ),
    areaHullBorder: sanitizeAreaBorder(raw.areaHullBorder),
    areaLabelSize: clamp(
      Number(raw.areaLabelSize ?? DEFAULT_GRAPH_SETTINGS.areaLabelSize),
      9,
      16
    ),
    areaSpread: clamp(Number(raw.areaSpread ?? DEFAULT_GRAPH_SETTINGS.areaSpread), 60, 480),
    areaOverrides: sanitizeAreaOverrides(raw.areaOverrides),
    textFadeThreshold: clamp(
      Number(raw.textFadeThreshold ?? DEFAULT_GRAPH_SETTINGS.textFadeThreshold),
      0.2,
      1.8
    ),
    maxLabelLength: clamp(
      Number(raw.maxLabelLength ?? DEFAULT_GRAPH_SETTINGS.maxLabelLength),
      10,
      44
    ),
    preventLabelOverlap: Boolean(
      raw.preventLabelOverlap ?? DEFAULT_GRAPH_SETTINGS.preventLabelOverlap
    ),
    nodeSizeScale: clamp(
      Number(raw.nodeSizeScale ?? DEFAULT_GRAPH_SETTINGS.nodeSizeScale),
      0.5,
      1.8
    ),
    linkThickness: clamp(
      Number(raw.linkThickness ?? DEFAULT_GRAPH_SETTINGS.linkThickness),
      0.4,
      2.5
    ),
    wikilinkOpacity: clamp(
      Number(raw.wikilinkOpacity ?? DEFAULT_GRAPH_SETTINGS.wikilinkOpacity),
      0,
      1
    ),
    centerStrength: clamp(
      Number(raw.centerStrength ?? DEFAULT_GRAPH_SETTINGS.centerStrength),
      0,
      0.3
    ),
    repelStrength: clamp(
      Number(raw.repelStrength ?? DEFAULT_GRAPH_SETTINGS.repelStrength),
      60,
      1200
    ),
    linkStrength: clamp(
      Number(raw.linkStrength ?? DEFAULT_GRAPH_SETTINGS.linkStrength),
      0.1,
      1.5
    ),
    linkDistance: clamp(
      Number(raw.linkDistance ?? DEFAULT_GRAPH_SETTINGS.linkDistance),
      50,
      260
    ),
    areaClusterStrength: clamp(
      Number(raw.areaClusterStrength ?? DEFAULT_GRAPH_SETTINGS.areaClusterStrength),
      0,
      0.6
    ),
    collideRadius: clamp(
      Number(raw.collideRadius ?? DEFAULT_GRAPH_SETTINGS.collideRadius),
      12,
      64
    ),
  };
}

function loadGraphSettings(): GraphSettings {
  try {
    const saved = readScopedStorage(STORAGE_SUFFIX, LEGACY_KEY);
    if (!saved) return DEFAULT_GRAPH_SETTINGS;
    const parsed = JSON.parse(saved) as Partial<GraphSettings>;
    if ((parsed.settingsVersion ?? 1) < CURRENT_SETTINGS_VERSION) {
      // Upgrade older settings to calibrated defaults while keeping user groups/overrides
      return sanitizeGraphSettings({
        ...DEFAULT_GRAPH_SETTINGS,
        groups: parsed.groups,
        areaOverrides: parsed.areaOverrides,
      });
    }
    return sanitizeGraphSettings(parsed);
  } catch {
    return DEFAULT_GRAPH_SETTINGS;
  }
}

export function useGraphSettings() {
  const [settings, setSettings] = useState<GraphSettings>(() => loadGraphSettings());

  useEffect(() => {
    writeScopedStorage(STORAGE_SUFFIX, JSON.stringify(settings));
  }, [settings]);

  const updateSettings = useCallback((patch: Partial<GraphSettings>) => {
    setSettings((prev) => sanitizeGraphSettings({ ...prev, ...patch }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_GRAPH_SETTINGS);
  }, []);

  return { settings, updateSettings, resetSettings };
}
