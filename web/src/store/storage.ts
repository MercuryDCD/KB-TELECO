declare global {
  interface Window {
    __KB_STORAGE_PREFIX__?: string;
  }
}

export function getStoragePrefix(): string {
  if (typeof window !== "undefined" && typeof window.__KB_STORAGE_PREFIX__ === "string") {
    return window.__KB_STORAGE_PREFIX__;
  }
  return "kb:";
}

export function scopedKey(suffix: string): string {
  return `${getStoragePrefix()}${suffix}`;
}

/**
 * Read a namespaced localStorage value, falling back once to a legacy unscoped key
 * so existing KB-MASTER-AI preferences migrate seamlessly.
 */
export function readScopedStorage(suffix: string, legacyKey?: string): string | null {
  try {
    const primary = scopedKey(suffix);
    const value = localStorage.getItem(primary);
    if (value !== null) return value;
    if (legacyKey) {
      const legacy = localStorage.getItem(legacyKey);
      if (legacy !== null) {
        localStorage.setItem(primary, legacy);
        return legacy;
      }
    }
  } catch {
    // ignore storage failures
  }
  return null;
}

export function writeScopedStorage(suffix: string, value: string): void {
  try {
    localStorage.setItem(scopedKey(suffix), value);
  } catch {
    // ignore storage failures
  }
}
