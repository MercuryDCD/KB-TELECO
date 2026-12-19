import { useCallback, useEffect, useMemo, useState } from "preact/hooks";
import type { KbDataset, SidebarMode } from "./types";
import { getMessages, I18nContext, resolveLocale } from "./i18n";
import { useKbManifest } from "./store/useKbData";
import { useKbRouter } from "./store/useKbRouter";
import { useTheme } from "./store/useTheme";
import { useVisualStyle } from "./store/useVisualStyle";
import { DEFAULT_LAYOUT_PREFS, useLayoutPrefs } from "./store/useLayoutPrefs";
import { useGraphSettings } from "./store/useGraphSettings";
import { TopBar } from "./components/TopBar";
import { Sidebar } from "./components/Sidebar";
import { HomeView } from "./components/HomeView";
import { NoteReader } from "./components/NoteReader";
import { MapReader } from "./components/MapReader";
import { RightInspector } from "./components/RightInspector";
import { GlobalGraphModal } from "./components/GlobalGraphModal";
import { CommandPalette } from "./components/CommandPalette";
import { HoverPreview } from "./components/HoverPreview";
import { DiagramZoomModal, type ZoomDiagramTarget } from "./components/DiagramZoomModal";

function KbShell({ dataset }: { dataset: KbDataset }) {
  const locale = resolveLocale(dataset.meta?.defaultLanguage);
  const t = useMemo(() => getMessages(locale), [locale]);
  const i18nValue = useMemo(() => ({ locale, t }), [locale, t]);

  const { route, navigateNote, navigateMap } = useKbRouter(dataset);
  const { theme, toggleTheme } = useTheme();
  const { visualStyle, setVisualStyle } = useVisualStyle();
  const { prefs: layoutPrefs, updatePrefs: updateLayoutPrefs, resetPrefs: resetLayoutPrefs } =
    useLayoutPrefs();
  const {
    settings: graphSettings,
    updateSettings: updateGraphSettings,
    resetSettings: resetGraphSettings,
  } = useGraphSettings();

  const [sidebarMode, setSidebarMode] = useState<SidebarMode>("routes");
  const [leftDrawerOpen, setLeftDrawerOpen] = useState(false);
  const [rightDrawerOpen, setRightDrawerOpen] = useState(false);
  const [layoutOpen, setLayoutOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [graphOpen, setGraphOpen] = useState(false);
  const [graphAncestralSlug, setGraphAncestralSlug] = useState<string | null>(null);
  const [zoomDiagram, setZoomDiagram] = useState<ZoomDiagramTarget | null>(null);

  // Sync HTML lang attribute
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Dynamic browser tab title per view
  useEffect(() => {
    const siteTitle = dataset.meta?.title || "Knowledge Base";
    if (route.view === "note") {
      const concept = dataset.concepts[route.slug];
      document.title = concept ? `${concept.title} · ${siteTitle}` : siteTitle;
    } else if (route.view === "map") {
      const map = dataset.maps[route.slug];
      document.title = map ? `${map.shortTitle || map.subject} · ${siteTitle}` : siteTitle;
    } else {
      document.title = siteTitle;
    }
  }, [route, dataset]);

  const activeNoteSlug = route.view === "note" ? route.slug : null;
  const activeRouteMap = route.view === "note" ? route.routeMap : null;

  const handleInspectorSelectNode = useCallback(
    (targetSlug: string) => {
      const preserveRoute =
        activeRouteMap && dataset.maps[activeRouteMap]?.orderedSlugs.includes(targetSlug)
          ? activeRouteMap
          : null;
      navigateNote(targetSlug, preserveRoute);
    },
    [activeRouteMap, dataset.maps, navigateNote]
  );

  const handleCloseRightMobile = useCallback(() => setRightDrawerOpen(false), []);
  const handleCloseLeftMobile = useCallback(() => setLeftDrawerOpen(false), []);
  const handleOpenGlobalGraph = useCallback(() => {
    setGraphAncestralSlug(null);
    setGraphOpen(true);
  }, []);
  const handleOpenAncestralGraph = useCallback((targetSlug: string) => {
    setGraphAncestralSlug(targetSlug);
    setGraphOpen(true);
  }, []);

  const handleResizeLeft = (e: PointerEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startW = layoutPrefs.leftWidth;
    document.body.classList.add("is-resizing-col");

    const onMove = (ev: PointerEvent) => {
      updateLayoutPrefs({ leftWidth: startW + (ev.clientX - startX) });
    };
    const onUp = () => {
      document.body.classList.remove("is-resizing-col");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const handleResizeRight = (e: PointerEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startW = layoutPrefs.rightWidth;
    document.body.classList.add("is-resizing-col");

    const onMove = (ev: PointerEvent) => {
      updateLayoutPrefs({ rightWidth: startW - (ev.clientX - startX) });
    };
    const onUp = () => {
      document.body.classList.remove("is-resizing-col");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const shellClasses = [
    "app-shell",
    activeNoteSlug ? "has-inspector" : "no-inspector",
    layoutPrefs.leftCollapsed ? "left-collapsed" : "",
    layoutPrefs.rightCollapsed ? "right-collapsed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <I18nContext.Provider value={i18nValue}>
      <div class={shellClasses}>
        <TopBar
          dataset={dataset}
          route={route}
          theme={theme}
          visualStyle={visualStyle}
          layoutPrefs={layoutPrefs}
          layoutOpen={layoutOpen}
          onToggleLayoutOpen={() => setLayoutOpen((v) => !v)}
          onCloseLayout={() => setLayoutOpen(false)}
          onUpdateLayoutPrefs={updateLayoutPrefs}
          onChangeVisualStyle={setVisualStyle}
          onResetLayoutPrefs={resetLayoutPrefs}
          onToggleTheme={toggleTheme}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenGlobalGraph={handleOpenGlobalGraph}
          onToggleLeftSidebar={() => {
            setRightDrawerOpen(false);
            setLeftDrawerOpen((v) => !v);
          }}
          onToggleRightInspector={() => {
            setLeftDrawerOpen(false);
            setRightDrawerOpen((v) => !v);
          }}
          showRightToggle={Boolean(activeNoteSlug)}
        />

        <div class="workspace-grid">
          <Sidebar
            dataset={dataset}
            route={route}
            mode={sidebarMode}
            onChangeMode={setSidebarMode}
            mobileOpen={leftDrawerOpen}
            onCloseMobile={handleCloseLeftMobile}
          />

          {!layoutPrefs.leftCollapsed && (
            <div
              class="pane-resizer pane-resizer-left"
              role="separator"
              aria-orientation="vertical"
              aria-label={t.app.resizeLeftSidebar}
              title={t.app.resizeLeftSidebarTitle}
              onPointerDown={handleResizeLeft}
              onDblClick={() => updateLayoutPrefs({ leftWidth: DEFAULT_LAYOUT_PREFS.leftWidth })}
            />
          )}

          <main class="main-pane" id="main-content">
            {route.view === "home" && (
              <HomeView
                dataset={dataset}
                onOpenSearch={() => setSearchOpen(true)}
                onOpenGlobalGraph={handleOpenGlobalGraph}
              />
            )}
            {route.view === "note" && (
              <NoteReader
                dataset={dataset}
                slug={route.slug}
                routeMap={route.routeMap}
                sectionHash={route.hash}
                theme={theme}
                visualStyle={visualStyle}
                onOpenAncestralGraph={handleOpenAncestralGraph}
                onZoomDiagram={setZoomDiagram}
              />
            )}
            {route.view === "map" && (
              <MapReader
                dataset={dataset}
                slug={route.slug}
                theme={theme}
                visualStyle={visualStyle}
                onZoomDiagram={setZoomDiagram}
              />
            )}
          </main>

          {activeNoteSlug && !layoutPrefs.rightCollapsed && (
            <div
              class="pane-resizer pane-resizer-right"
              role="separator"
              aria-orientation="vertical"
              aria-label={t.app.resizeRightInspector}
              title={t.app.resizeRightInspectorTitle}
              onPointerDown={handleResizeRight}
              onDblClick={() => updateLayoutPrefs({ rightWidth: DEFAULT_LAYOUT_PREFS.rightWidth })}
            />
          )}

          {activeNoteSlug && (
            <RightInspector
              dataset={dataset}
              slug={activeNoteSlug}
              routeMap={activeRouteMap}
              theme={theme}
              visualStyle={visualStyle}
              graphSettings={graphSettings}
              localGraphHeight={layoutPrefs.localGraphHeight}
              onResizeLocalGraph={(h) => updateLayoutPrefs({ localGraphHeight: h })}
              onResetLocalGraphHeight={() =>
                updateLayoutPrefs({ localGraphHeight: DEFAULT_LAYOUT_PREFS.localGraphHeight })
              }
              mobileOpen={rightDrawerOpen}
              onCloseMobile={handleCloseRightMobile}
              onOpenGlobalGraph={handleOpenGlobalGraph}
              onOpenAncestralGraph={handleOpenAncestralGraph}
              onSelectNode={handleInspectorSelectNode}
            />
          )}
        </div>

        <GlobalGraphModal
          open={graphOpen}
          dataset={dataset}
          activeSlug={activeNoteSlug}
          ancestralTargetSlug={graphAncestralSlug}
          onClearAncestralTarget={() => setGraphAncestralSlug(null)}
          theme={theme}
          visualStyle={visualStyle}
          graphSettings={graphSettings}
          onUpdateGraphSettings={updateGraphSettings}
          onResetGraphSettings={resetGraphSettings}
          onClose={() => setGraphOpen(false)}
          onSelectNode={(targetSlug) => navigateNote(targetSlug)}
        />

        <CommandPalette
          open={searchOpen}
          dataset={dataset}
          onClose={() => setSearchOpen(false)}
          onSelectConcept={(slug) => navigateNote(slug)}
          onSelectMap={(slug) => navigateMap(slug)}
        />

        <HoverPreview dataset={dataset} />

        <DiagramZoomModal target={zoomDiagram} onClose={() => setZoomDiagram(null)} />
      </div>
    </I18nContext.Provider>
  );
}

export function App() {
  const { dataset, loading, error } = useKbManifest();
  const initialLocale = resolveLocale(document.documentElement.lang);
  const t = useMemo(() => getMessages(initialLocale), [initialLocale]);

  if (error) {
    return (
      <div class="kb-boot-state">
        <h2>{t.app.loadErrorTitle}</h2>
        <p>{t.app.loadErrorBody}</p>
        <button type="button" class="btn-primary" onClick={() => window.location.reload()}>
          {t.app.reload}
        </button>
      </div>
    );
  }

  if (loading || !dataset) {
    return (
      <div class="kb-boot-state">
        <div class="kb-spinner" aria-hidden="true" />
        <p>{t.app.loadingKb}</p>
      </div>
    );
  }

  return <KbShell dataset={dataset} />;
}
