import { useCallback, useEffect, useLayoutEffect, useState } from "preact/hooks";
import type { VisualStyle } from "../types";
import { readScopedStorage, scopedKey, writeScopedStorage } from "./storage";

const STORAGE_SUFFIX = "style";
const LEGACY_KEY = "kb-style";

function isVisualStyle(value: string | null): value is VisualStyle {
  return value === "classic" || value === "ethereal" || value === "tactile";
}

function readInitialStyle(): VisualStyle {
  const saved = readScopedStorage(STORAGE_SUFFIX, LEGACY_KEY);
  if (isVisualStyle(saved)) return saved;
  return "tactile";
}

function applyVisualStyle(style: VisualStyle) {
  document.documentElement.dataset.style = style;
}

export function useVisualStyle() {
  const [visualStyle, setVisualStyle] = useState<VisualStyle>(readInitialStyle);

  useLayoutEffect(() => {
    applyVisualStyle(visualStyle);
    writeScopedStorage(STORAGE_SUFFIX, visualStyle);
  }, [visualStyle]);

  useEffect(() => {
    const expectedKey = scopedKey(STORAGE_SUFFIX);
    const onStorage = (e: StorageEvent) => {
      if (e.key === expectedKey && isVisualStyle(e.newValue)) {
        setVisualStyle(e.newValue);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const updateVisualStyle = useCallback((next: VisualStyle) => {
    setVisualStyle(next);
  }, []);

  return { visualStyle, setVisualStyle: updateVisualStyle };
}
