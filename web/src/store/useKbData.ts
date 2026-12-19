import { useEffect, useState } from "preact/hooks";
import type { ConceptContent, KbDataset, StudyMapContent } from "../types";

const noteCache = new Map<string, ConceptContent>();
const noteInflight = new Map<string, Promise<ConceptContent>>();
const mapCache = new Map<string, StudyMapContent>();
const mapInflight = new Map<string, Promise<StudyMapContent>>();

let manifestCache: KbDataset | null = null;
let manifestPromise: Promise<KbDataset> | null = null;

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  return (await res.json()) as T;
}

export function loadManifest(): Promise<KbDataset> {
  if (manifestCache) return Promise.resolve(manifestCache);
  if (!manifestPromise) {
    manifestPromise = fetchJson<KbDataset>("./data/manifest.json").then((data) => {
      manifestCache = data;
      return data;
    });
  }
  return manifestPromise;
}

export function fetchNoteContent(slug: string): Promise<ConceptContent> {
  const cached = noteCache.get(slug);
  if (cached) return Promise.resolve(cached);
  let pending = noteInflight.get(slug);
  if (!pending) {
    pending = fetchJson<ConceptContent>(`./data/notes/${encodeURIComponent(slug)}.json`)
      .then((payload) => {
        noteCache.set(slug, payload);
        noteInflight.delete(slug);
        return payload;
      })
      .catch((err) => {
        noteInflight.delete(slug);
        throw err;
      });
    noteInflight.set(slug, pending);
  }
  return pending;
}

export function fetchMapContent(slug: string): Promise<StudyMapContent> {
  const cached = mapCache.get(slug);
  if (cached) return Promise.resolve(cached);
  let pending = mapInflight.get(slug);
  if (!pending) {
    pending = fetchJson<StudyMapContent>(`./data/maps/${encodeURIComponent(slug)}.json`)
      .then((payload) => {
        mapCache.set(slug, payload);
        mapInflight.delete(slug);
        return payload;
      })
      .catch((err) => {
        mapInflight.delete(slug);
        throw err;
      });
    mapInflight.set(slug, pending);
  }
  return pending;
}

export function prefetchNote(slug: string): void {
  if (!slug || noteCache.has(slug) || noteInflight.has(slug)) return;
  void fetchNoteContent(slug).catch(() => {});
}

export function prefetchMap(slug: string): void {
  if (!slug || mapCache.has(slug) || mapInflight.has(slug)) return;
  void fetchMapContent(slug).catch(() => {});
}

export function useKbManifest(): {
  dataset: KbDataset | null;
  loading: boolean;
  error: string | null;
} {
  const [dataset, setDataset] = useState<KbDataset | null>(manifestCache);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (manifestCache) {
      setDataset(manifestCache);
      return;
    }
    let cancelled = false;
    loadManifest()
      .then((data) => {
        if (!cancelled) setDataset(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : String(err));
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { dataset, loading: !dataset && !error, error };
}

export function useNoteContent(slug: string | null): {
  content: ConceptContent | null;
  loading: boolean;
  error: string | null;
} {
  const [content, setContent] = useState<ConceptContent | null>(() =>
    slug ? noteCache.get(slug) ?? null : null
  );
  const [loading, setLoading] = useState<boolean>(() => Boolean(slug && !noteCache.has(slug)));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setContent(null);
      setLoading(false);
      setError(null);
      return;
    }
    const cached = noteCache.get(slug);
    if (cached) {
      setContent(cached);
      setLoading(false);
      setError(null);
      return;
    }

    let cancelled = false;
    setContent(null);
    setLoading(true);
    setError(null);

    fetchNoteContent(slug)
      .then((data) => {
        if (!cancelled) {
          setContent(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : String(err));
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  return { content, loading, error };
}

export function useMapContent(slug: string | null): {
  content: StudyMapContent | null;
  loading: boolean;
  error: string | null;
} {
  const [content, setContent] = useState<StudyMapContent | null>(() =>
    slug ? mapCache.get(slug) ?? null : null
  );
  const [loading, setLoading] = useState<boolean>(() => Boolean(slug && !mapCache.has(slug)));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setContent(null);
      setLoading(false);
      setError(null);
      return;
    }
    const cached = mapCache.get(slug);
    if (cached) {
      setContent(cached);
      setLoading(false);
      setError(null);
      return;
    }

    let cancelled = false;
    setContent(null);
    setLoading(true);
    setError(null);

    fetchMapContent(slug)
      .then((data) => {
        if (!cancelled) {
          setContent(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : String(err));
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  return { content, loading, error };
}
