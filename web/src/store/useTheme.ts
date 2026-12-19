import { useCallback, useEffect, useLayoutEffect, useState } from "preact/hooks";
import type { ThemeMode } from "../types";
import { readScopedStorage, scopedKey, writeScopedStorage } from "./storage";

const STORAGE_SUFFIX = "theme";
const LEGACY_KEY = "kb-theme";

function readInitialTheme(): ThemeMode {
  const saved = readScopedStorage(STORAGE_SUFFIX, LEGACY_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return "dark";
}

function applyTheme(theme: ThemeMode) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.setAttribute("content", theme);
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);

  useLayoutEffect(() => {
    applyTheme(theme);
    writeScopedStorage(STORAGE_SUFFIX, theme);
  }, [theme]);

  useEffect(() => {
    const expectedKey = scopedKey(STORAGE_SUFFIX);
    const onStorage = (e: StorageEvent) => {
      if (e.key === expectedKey && (e.newValue === "light" || e.newValue === "dark")) {
        setTheme(e.newValue);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return { theme, toggleTheme };
}
