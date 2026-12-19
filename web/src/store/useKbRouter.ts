import { useCallback, useEffect, useState } from "preact/hooks";
import type { KbDataset } from "../types";

export type RouteState =
  | { view: "home" }
  | { view: "note"; slug: string; routeMap: string | null; hash: string }
  | { view: "map"; slug: string };

function parseHash(dataset: KbDataset): RouteState {
  const raw = window.location.hash.replace(/^#/, "");
  if (!raw || raw === "/") return { view: "home" };

  const [pathPart, queryPart] = raw.split("?", 2);
  const params = new URLSearchParams(queryPart || "");
  const routeParam = params.get("route");
  const routeMap = routeParam && dataset.maps[routeParam] ? routeParam : null;
  const hash = params.get("sec") || "";

  const noteMatch = /^\/note\/([^/]+)$/.exec(pathPart);
  if (noteMatch) {
    const slug = decodeURIComponent(noteMatch[1]);
    if (dataset.concepts[slug]) {
      return { view: "note", slug, routeMap, hash };
    }
    if (dataset.maps[slug]) {
      return { view: "map", slug };
    }
  }

  const mapMatch = /^\/map\/([^/]+)$/.exec(pathPart);
  if (mapMatch) {
    const slug = decodeURIComponent(mapMatch[1]);
    if (dataset.maps[slug]) {
      return { view: "map", slug };
    }
  }

  return { view: "home" };
}

export function buildNoteHash(slug: string, routeMap?: string | null, sectionHash?: string): string {
  const params = new URLSearchParams();
  if (routeMap) params.set("route", routeMap);
  if (sectionHash) params.set("sec", sectionHash);
  const qs = params.toString();
  return `#/note/${encodeURIComponent(slug)}${qs ? `?${qs}` : ""}`;
}

export function useKbRouter(dataset: KbDataset) {
  const [route, setRoute] = useState<RouteState>(() => parseHash(dataset));

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash(dataset));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [dataset]);

  const navigateHome = useCallback(() => {
    window.location.hash = "#/";
  }, []);

  const navigateNote = useCallback(
    (slug: string, routeMap?: string | null, sectionHash?: string) => {
      window.location.hash = buildNoteHash(slug, routeMap, sectionHash);
    },
    []
  );

  const navigateMap = useCallback((slug: string) => {
    window.location.hash = `#/map/${encodeURIComponent(slug)}`;
  }, []);

  return { route, navigateHome, navigateNote, navigateMap };
}
