import { useEffect, useState } from "preact/hooks";
import { ChevronDown, ChevronRight, Layers, Map as MapIcon, X } from "lucide-preact";
import type { KbDataset, SidebarMode } from "../types";
import { buildNoteHash, type RouteState } from "../store/useKbRouter";
import { formatMapPeriod, useI18n } from "../i18n";

interface SidebarProps {
  dataset: KbDataset;
  route: RouteState;
  mode: SidebarMode;
  onChangeMode: (mode: SidebarMode) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  dataset,
  route,
  mode,
  onChangeMode,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const { t } = useI18n();
  const [expandedRouteMaps, setExpandedRouteMaps] = useState<Record<string, boolean>>({});
  const [expandedRouteGroups, setExpandedRouteGroups] = useState<Record<string, boolean>>({});
  const [collapsedAreaGroups, setCollapsedAreaGroups] = useState<Record<string, boolean>>({});

  const activeSlug = route.view === "note" ? route.slug : null;
  const activeMapSlug =
    route.view === "map" ? route.slug : route.view === "note" ? route.routeMap : null;

  useEffect(() => {
    if (activeMapSlug) {
      setExpandedRouteMaps((prev) =>
        prev[activeMapSlug] ? prev : { ...prev, [activeMapSlug]: true }
      );
    }
  }, [activeMapSlug]);

  const toggleRouteMap = (mapSlug: string) => {
    setExpandedRouteMaps((prev) => ({ ...prev, [mapSlug]: !prev[mapSlug] }));
  };

  const toggleRouteGroup = (key: string) => {
    setExpandedRouteGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleAreaGroup = (key: string) => {
    setCollapsedAreaGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      {mobileOpen && <div class="drawer-backdrop" onClick={onCloseMobile} aria-hidden="true" />}
      <aside class={`sidebar-left ${mobileOpen ? "is-open" : ""}`} aria-label={t.sidebar.navAria}>
        <div class="sidebar-header">
          <div class="mode-switch" role="tablist" aria-label={t.sidebar.orderingAria}>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "routes"}
              class={`mode-tab ${mode === "routes" ? "is-active" : ""}`}
              onClick={() => onChangeMode("routes")}
            >
              <MapIcon size={14} />
              <span>{t.sidebar.routes}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "areas"}
              class={`mode-tab ${mode === "areas" ? "is-active" : ""}`}
              onClick={() => onChangeMode("areas")}
            >
              <Layers size={14} />
              <span>{t.sidebar.areas}</span>
            </button>
          </div>
          <button
            type="button"
            class="icon-btn mobile-only"
            onClick={onCloseMobile}
            aria-label={t.sidebar.closeSidebar}
          >
            <X size={16} />
          </button>
        </div>

        <div class="sidebar-scroll">
          {mode === "routes" ? (
            <div class="nav-tree">
              {dataset.mapOrder.map((mapSlug) => {
                const map = dataset.maps[mapSlug];
                if (!map) return null;
                const isMapActive = activeMapSlug === mapSlug && route.view === "map";
                const isMapExpanded = !!expandedRouteMaps[map.slug];
                let stepCounter = 0;

                return (
                  <div key={mapSlug} class={`route-section ${isMapExpanded ? "is-expanded" : ""}`}>
                    <div class="route-section-header">
                      <button
                        type="button"
                        class="route-section-toggle"
                        onClick={() => toggleRouteMap(map.slug)}
                        aria-expanded={isMapExpanded}
                      >
                        <span class="route-section-chevron">
                          {isMapExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                        </span>
                        <span class="route-section-heading">
                          <span class="route-meta-row">
                            <span class="route-meta-tag">{formatMapPeriod(map, t, "moc")}</span>
                            <span class="count-pill">{map.orderedSlugs.length}</span>
                          </span>
                          <span class={`route-title-text ${isMapActive ? "is-active" : ""}`}>
                            {map.shortTitle || map.subject}
                          </span>
                          {map.subtitle && <span class="route-subtitle">{map.subtitle}</span>}
                        </span>
                      </button>

                      <a
                        href={`#/map/${map.slug}`}
                        class={`route-map-link ${isMapActive ? "is-active" : ""}`}
                        onClick={onCloseMobile}
                        title={t.sidebar.openMap(map.shortTitle || map.subject)}
                        aria-label={t.sidebar.openMap(map.shortTitle || map.subject)}
                      >
                        <MapIcon size={13} />
                      </a>
                    </div>

                    {isMapExpanded && (
                      <div class="route-blocks">
                        {map.blocks.map((block) => {
                          const groupKey = `${map.slug}:${block.id}`;
                          const isExpanded = !!expandedRouteGroups[groupKey];
                          return (
                            <div key={groupKey} class="nav-group">
                              <button
                                type="button"
                                class="nav-group-toggle"
                                onClick={() => toggleRouteGroup(groupKey)}
                                aria-expanded={isExpanded}
                              >
                                {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                                <span>{block.title}</span>
                              </button>

                              {isExpanded && (
                                <ul class="nav-list">
                                  {block.items.map((item) => {
                                    stepCounter += 1;
                                    const isCurrent =
                                      activeSlug === item.slug &&
                                      (route.view !== "note" ||
                                        !route.routeMap ||
                                        route.routeMap === map.slug);
                                    return (
                                      <li key={item.slug}>
                                        <a
                                          href={buildNoteHash(item.slug, map.slug)}
                                          class={`nav-item ${isCurrent ? "is-active" : ""}`}
                                          data-slug={item.slug}
                                          onClick={onCloseMobile}
                                        >
                                          <span class="nav-step">{stepCounter}</span>
                                          <span class="nav-item-label">{item.title}</span>
                                        </a>
                                      </li>
                                    );
                                  })}
                                </ul>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div class="nav-tree">
              {dataset.areas.map((group) => {
                const groupKey = `area:${group.area}`;
                const isCollapsed = !!collapsedAreaGroups[groupKey];
                return (
                  <div key={group.area} class="nav-group area-group">
                    <button
                      type="button"
                      class="nav-group-toggle"
                      onClick={() => toggleAreaGroup(groupKey)}
                      aria-expanded={!isCollapsed}
                    >
                      {isCollapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
                      <span class="area-dot" style={{ backgroundColor: group.color }} />
                      <span>{group.label}</span>
                      <span class="count-pill">
                        {group.secondarySlugs?.length
                          ? `${group.orderedSlugs.length}+${group.secondarySlugs.length}`
                          : group.orderedSlugs.length}
                      </span>
                    </button>

                    {!isCollapsed && (
                      <ul class="nav-list">
                        {group.orderedSlugs.map((slug, idx) => {
                          const c = dataset.concepts[slug];
                          if (!c) return null;
                          const isCurrent = activeSlug === slug;
                          return (
                            <li key={slug}>
                              <a
                                href={buildNoteHash(slug)}
                                class={`nav-item ${isCurrent ? "is-active" : ""}`}
                                data-slug={slug}
                                onClick={onCloseMobile}
                              >
                                <span class="nav-step">{idx + 1}</span>
                                <span class="nav-item-label">{c.title}</span>
                              </a>
                            </li>
                          );
                        })}
                        {(group.secondarySlugs || []).map((slug) => {
                          const c = dataset.concepts[slug];
                          if (!c) return null;
                          const isCurrent = activeSlug === slug;
                          return (
                            <li key={`sec-${slug}`}>
                              <a
                                href={buildNoteHash(slug)}
                                class={`nav-item is-bridge ${isCurrent ? "is-active" : ""}`}
                                data-slug={slug}
                                onClick={onCloseMobile}
                              >
                                <span class="nav-step">·</span>
                                <span class="nav-item-label">{c.title}</span>
                                <span class="bridge-tag">{t.sidebar.bridge}</span>
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
