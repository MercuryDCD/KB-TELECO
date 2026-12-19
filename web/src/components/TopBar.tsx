import {
  Menu,
  Moon,
  Network,
  PanelLeft,
  PanelRight,
  Search,
  SlidersHorizontal,
  Sun,
} from "lucide-preact";
import type { KbDataset, ThemeMode, VisualStyle } from "../types";
import type { RouteState } from "../store/useKbRouter";
import type { LayoutPrefs } from "../store/useLayoutPrefs";
import { formatMapPeriod, useI18n } from "../i18n";
import { LayoutSettingsPopover } from "./LayoutSettingsPopover";

interface TopBarProps {
  dataset: KbDataset;
  route: RouteState;
  theme: ThemeMode;
  visualStyle: VisualStyle;
  layoutPrefs: LayoutPrefs;
  layoutOpen: boolean;
  onToggleLayoutOpen: () => void;
  onCloseLayout: () => void;
  onUpdateLayoutPrefs: (patch: Partial<LayoutPrefs>) => void;
  onChangeVisualStyle: (style: VisualStyle) => void;
  onResetLayoutPrefs: () => void;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenGlobalGraph: () => void;
  onToggleLeftSidebar: () => void;
  onToggleRightInspector: () => void;
  showRightToggle: boolean;
}

export function TopBar({
  dataset,
  route,
  theme,
  visualStyle,
  layoutPrefs,
  layoutOpen,
  onToggleLayoutOpen,
  onCloseLayout,
  onUpdateLayoutPrefs,
  onChangeVisualStyle,
  onResetLayoutPrefs,
  onToggleTheme,
  onOpenSearch,
  onOpenGlobalGraph,
  onToggleLeftSidebar,
  onToggleRightInspector,
  showRightToggle,
}: TopBarProps) {
  const { t } = useI18n();
  let crumbSection: { label: string; href: string } | null = null;
  let crumbCurrent: string | null = null;

  if (route.view === "note") {
    const concept = dataset.concepts[route.slug];
    if (concept) {
      if (route.routeMap && dataset.maps[route.routeMap]) {
        const m = dataset.maps[route.routeMap];
        crumbSection = { label: m.shortTitle || m.subject, href: `#/map/${m.slug}` };
      } else {
        const areaInfo = dataset.areas.find((a) => a.area === concept.area);
        crumbSection = { label: areaInfo?.label || concept.area, href: "#/" };
      }
      crumbCurrent = concept.title;
    }
  } else if (route.view === "map") {
    const m = dataset.maps[route.slug];
    if (m) {
      crumbSection = { label: formatMapPeriod(m, t, "short"), href: "#/" };
      crumbCurrent = m.shortTitle || m.subject;
    }
  }

  return (
    <header class="topbar">
      <div class="topbar-left">
        <button
          type="button"
          class="icon-btn mobile-only"
          onClick={onToggleLeftSidebar}
          aria-label={t.topbar.toggleNavigation}
          title={t.topbar.navigation}
        >
          <Menu size={18} />
        </button>

        <button
          type="button"
          class={`icon-btn desktop-only ${!layoutPrefs.leftCollapsed ? "is-active" : ""}`}
          onClick={() => onUpdateLayoutPrefs({ leftCollapsed: !layoutPrefs.leftCollapsed })}
          aria-label={t.topbar.toggleLeftSidebar}
          title={layoutPrefs.leftCollapsed ? t.topbar.showLeftSidebar : t.topbar.hideLeftSidebar}
        >
          <PanelLeft size={17} />
        </button>

        <a href="#/" class="brand-link">
          <span class="brand-mark" aria-hidden="true">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              class="brand-icon"
            >
              <circle cx="12" cy="12" r="5.5" />
              <path d="M 6.55 12.73 A 10.5 2.2 -28 1 0 15.65 7.89" />
            </svg>
          </span>
          <span class="brand-name">{dataset.meta.brandName || dataset.meta.title}</span>
        </a>

        {crumbSection && crumbCurrent && (
          <nav class="breadcrumbs" aria-label={t.topbar.breadcrumb}>
            <span class="crumb-sep">/</span>
            <a href={crumbSection.href} class="crumb-parent">
              {crumbSection.label}
            </a>
            <span class="crumb-sep">/</span>
            <span class="crumb-current">{crumbCurrent}</span>
          </nav>
        )}
      </div>

      <div class="topbar-actions">
        <button
          type="button"
          class="search-trigger"
          onClick={onOpenSearch}
          title={t.topbar.searchTitle}
        >
          <Search size={15} />
          <span class="search-trigger-label">{t.topbar.searchLabel}</span>
          <kbd class="kbd-hint">Ctrl K</kbd>
        </button>

        <button
          type="button"
          class="action-btn"
          onClick={onOpenGlobalGraph}
          title={t.topbar.openGlobalGraphTitle}
        >
          <Network size={16} />
          <span class="hide-sm">{t.topbar.graph}</span>
        </button>

        <div class="layout-trigger-wrap">
          <button
            type="button"
            data-layout-trigger
            class={`icon-btn ${layoutOpen ? "is-active" : ""}`}
            onClick={onToggleLayoutOpen}
            aria-expanded={layoutOpen}
            aria-label={t.topbar.layoutAria}
            title={t.topbar.layoutTitle}
          >
            <SlidersHorizontal size={16} />
          </button>

          <LayoutSettingsPopover
            open={layoutOpen}
            prefs={layoutPrefs}
            visualStyle={visualStyle}
            hasInspector={showRightToggle}
            onUpdate={onUpdateLayoutPrefs}
            onChangeVisualStyle={onChangeVisualStyle}
            onReset={onResetLayoutPrefs}
            onClose={onCloseLayout}
          />
        </div>

        <button
          type="button"
          class="icon-btn"
          onClick={onToggleTheme}
          aria-label={theme === "dark" ? t.topbar.switchToLight : t.topbar.switchToDark}
          title={theme === "dark" ? t.topbar.lightMode : t.topbar.darkMode}
        >
          {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        {showRightToggle && (
          <>
            <button
              type="button"
              class={`icon-btn desktop-only ${!layoutPrefs.rightCollapsed ? "is-active" : ""}`}
              onClick={() => onUpdateLayoutPrefs({ rightCollapsed: !layoutPrefs.rightCollapsed })}
              aria-label={t.topbar.toggleRightPanel}
              title={
                layoutPrefs.rightCollapsed ? t.topbar.showRightPanel : t.topbar.hideRightPanel
              }
            >
              <PanelRight size={17} />
            </button>

            <button
              type="button"
              class="icon-btn inspector-toggle"
              onClick={onToggleRightInspector}
              aria-label={t.topbar.toggleOutlinePanel}
              title={t.topbar.localGraphOutline}
            >
              <PanelRight size={17} />
            </button>
          </>
        )}
      </div>
    </header>
  );
}
