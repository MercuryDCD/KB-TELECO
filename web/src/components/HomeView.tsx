import { ArrowRight, Compass, Layers, Map as MapIcon, Network, Search } from "lucide-preact";
import type { KbDataset } from "../types";
import { buildNoteHash } from "../store/useKbRouter";
import { formatMapPeriod, useI18n } from "../i18n";

interface HomeViewProps {
  dataset: KbDataset;
  onOpenSearch: () => void;
  onOpenGlobalGraph: () => void;
}

export function HomeView({ dataset, onOpenSearch, onOpenGlobalGraph }: HomeViewProps) {
  const { t } = useI18n();
  const totalConcepts = Object.keys(dataset.concepts).length;
  const totalMaps = dataset.mapOrder.length;
  const totalEdges = dataset.graph.edges.length;
  const meta = dataset.meta;

  return (
    <div class="home-view">
      <section class="home-hero">
        {meta.kicker && <div class="hero-kicker">{meta.kicker}</div>}
        <h1>{meta.title}</h1>
        {meta.lead && <p class="hero-lead">{meta.lead}</p>}

        <div class="hero-actions">
          <button type="button" class="btn-primary" onClick={onOpenGlobalGraph}>
            <Network size={16} />
            <span>{t.home.exploreGlobalGraph}</span>
          </button>
          <button type="button" class="btn-secondary" onClick={onOpenSearch}>
            <Search size={16} />
            <span>{t.home.quickSearch}</span>
          </button>
        </div>

        <div class="hero-stats">
          <span class="hero-stat-pill">
            <strong>{totalConcepts}</strong> {t.home.conceptsCount}
          </span>
          <span class="hero-stat-pill">
            <strong>{totalMaps}</strong> {t.home.studyRoutesCount}
          </span>
          <span class="hero-stat-pill">
            <strong>{totalEdges}</strong> {t.home.graphLinksCount}
          </span>
        </div>
      </section>

      <section class="home-section">
        <div class="section-heading">
          <MapIcon size={18} />
          <h2>{t.home.studyRoutesHeading}</h2>
        </div>
        <div class="cards-grid">
          {dataset.mapOrder.map((slug) => {
            const map = dataset.maps[slug];
            if (!map) return null;
            const firstSlug = map.orderedSlugs[0];
            return (
              <article key={slug} class="route-card">
                <div class="route-card-top">
                  <span class="badge-muted">{formatMapPeriod(map, t, "short")}</span>
                  <span class="badge-muted">{t.home.notesCount(map.orderedSlugs.length)}</span>
                </div>
                <h3>
                  <a href={`#/map/${map.slug}`}>{map.shortTitle || map.subject}</a>
                </h3>
                {map.subtitle && <div class="route-card-subtitle">{map.subtitle}</div>}
                <p class="route-card-summary">{map.summary}</p>
                <div class="route-card-blocks">
                  {map.blocks.map((b) => (
                    <span key={b.id} class="block-chip">
                      {b.title.split("—")[0].trim()}
                    </span>
                  ))}
                </div>
                <div class="route-card-actions">
                  {firstSlug && (
                    <a href={buildNoteHash(firstSlug, map.slug)} class="btn-link-primary">
                      <span>{t.home.startRoute}</span>
                      <ArrowRight size={15} class="route-arrow" />
                    </a>
                  )}
                  <a href={`#/map/${map.slug}`} class="btn-link-muted">
                    {t.home.viewMap}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section class="home-section">
        <div class="section-heading">
          <Layers size={18} />
          <h2>{t.home.browseByAreaHeading}</h2>
        </div>
        <div class="areas-grid">
          {dataset.areas.map((group) => (
            <article
              key={group.area}
              class="area-card"
              style={{ "--area-color": group.color } as Record<string, string>}
            >
              <div class="area-card-header">
                <span class="area-dot-lg" style={{ backgroundColor: group.color }} />
                <h3>{group.label}</h3>
                <span class="count-pill">
                  {group.secondarySlugs?.length
                    ? `${group.orderedSlugs.length} + ${group.secondarySlugs.length}`
                    : group.orderedSlugs.length}
                </span>
              </div>
              {group.orderedSlugs.length > 0 && (
                <ol class="ordered-concept-list">
                  {group.orderedSlugs.map((slug) => {
                    const c = dataset.concepts[slug];
                    if (!c) return null;
                    return (
                      <li key={slug}>
                        <a href={buildNoteHash(slug)} class="wikilink-row" data-slug={slug}>
                          <span class="concept-row-title">{c.title}</span>
                          {c.prerequisites.length > 0 && (
                            <span class="prereq-count" title={t.home.prerequisites}>
                              <Compass size={12} />
                              {c.prerequisites.length}
                            </span>
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ol>
              )}
              {group.secondarySlugs?.length > 0 && (
                <div class="bridge-sublist">
                  <div class="bridge-sublist-title">{t.home.overlappingBridge}</div>
                  <ul>
                    {group.secondarySlugs.map((slug) => {
                      const c = dataset.concepts[slug];
                      if (!c) return null;
                      return (
                        <li key={`sec-${slug}`}>
                          <a href={buildNoteHash(slug)} class="wikilink-row" data-slug={slug}>
                            <span class="concept-row-title">{c.title}</span>
                            <span class="bridge-tag">{c.area}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
