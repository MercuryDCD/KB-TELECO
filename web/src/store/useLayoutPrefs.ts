import { useCallback, useEffect, useState } from "preact/hooks";
import { readScopedStorage, writeScopedStorage } from "./storage";

export interface LayoutPrefs {
  leftWidth: number;
  rightWidth: number;
  localGraphHeight: number;
  leftCollapsed: boolean;
  rightCollapsed: boolean;
  noteMaxWidthCh: number;
  noteFullWidth: boolean;
  noteFontSizePx: number;
}

export const MIN_LOCAL_GRAPH_HEIGHT = 220;
export const MAX_LOCAL_GRAPH_HEIGHT = 460;

export const DEFAULT_LAYOUT_PREFS: LayoutPrefs = {
  leftWidth: 272,
  rightWidth: 320,
  localGraphHeight: 240,
  leftCollapsed: true,
  rightCollapsed: false,
  noteMaxWidthCh: 140,
  noteFullWidth: false,
  noteFontSizePx: 16,
};

const STORAGE_SUFFIX = "layout-prefs";
const LEGACY_KEY = "kb-layout-prefs";

export function clampNumber(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function sanitizePrefs(raw: Partial<LayoutPrefs>): LayoutPrefs {
  return {
    leftWidth: clampNumber(Number(raw.leftWidth ?? DEFAULT_LAYOUT_PREFS.leftWidth), 200, 440),
    rightWidth: clampNumber(Number(raw.rightWidth ?? DEFAULT_LAYOUT_PREFS.rightWidth), 240, 520),
    localGraphHeight: clampNumber(
      Number(raw.localGraphHeight ?? DEFAULT_LAYOUT_PREFS.localGraphHeight),
      MIN_LOCAL_GRAPH_HEIGHT,
      MAX_LOCAL_GRAPH_HEIGHT
    ),
    leftCollapsed: Boolean(raw.leftCollapsed ?? DEFAULT_LAYOUT_PREFS.leftCollapsed),
    rightCollapsed: Boolean(raw.rightCollapsed ?? DEFAULT_LAYOUT_PREFS.rightCollapsed),
    noteMaxWidthCh: clampNumber(
      Number(raw.noteMaxWidthCh ?? DEFAULT_LAYOUT_PREFS.noteMaxWidthCh),
      68,
      140
    ),
    noteFullWidth: Boolean(raw.noteFullWidth ?? DEFAULT_LAYOUT_PREFS.noteFullWidth),
    noteFontSizePx: clampNumber(
      Number(raw.noteFontSizePx ?? DEFAULT_LAYOUT_PREFS.noteFontSizePx),
      14,
      20
    ),
  };
}

function loadPrefs(): LayoutPrefs {
  try {
    const saved = readScopedStorage(STORAGE_SUFFIX, LEGACY_KEY);
    if (!saved) return DEFAULT_LAYOUT_PREFS;
    return sanitizePrefs(JSON.parse(saved) as Partial<LayoutPrefs>);
  } catch {
    return DEFAULT_LAYOUT_PREFS;
  }
}

export function useLayoutPrefs() {
  const [prefs, setPrefs] = useState<LayoutPrefs>(() => loadPrefs());

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--left-sidebar-width", `${prefs.leftWidth}px`);
    root.style.setProperty("--right-inspector-width", `${prefs.rightWidth}px`);
    root.style.setProperty("--local-graph-height", `${prefs.localGraphHeight}px`);
    root.style.setProperty(
      "--note-max-width",
      prefs.noteFullWidth ? "100%" : `${prefs.noteMaxWidthCh}ch`
    );
    root.style.setProperty("--note-font-size", `${prefs.noteFontSizePx}px`);
    writeScopedStorage(STORAGE_SUFFIX, JSON.stringify(prefs));
  }, [prefs]);

  const updatePrefs = useCallback((patch: Partial<LayoutPrefs>) => {
    setPrefs((prev) => sanitizePrefs({ ...prev, ...patch }));
  }, []);

  const resetPrefs = useCallback(() => {
    setPrefs(DEFAULT_LAYOUT_PREFS);
  }, []);

  return { prefs, updatePrefs, resetPrefs };
}
