import { useEffect, useRef, useState } from "preact/hooks";
import type { KbDataset } from "../types";
import { prefetchMap, prefetchNote } from "../store/useKbData";
import { useI18n } from "../i18n";

interface HoverState {
  slug: string;
  rect: { left: number; top: number; bottom: number; width: number };
}

interface HoverPreviewProps {
  dataset: KbDataset;
}

export function HoverPreview({ dataset }: HoverPreviewProps) {
  const { t } = useI18n();
  const [hover, setHover] = useState<HoverState | null>(null);
  const openTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const clearTimers = () => {
      if (openTimer.current) {
        window.clearTimeout(openTimer.current);
        openTimer.current = null;
      }
      if (closeTimer.current) {
        window.clearTimeout(closeTimer.current);
        closeTimer.current = null;
      }
    };

    const scheduleOpen = (el: HTMLElement) => {
      const slug = el.dataset.slug;
      if (!slug || !dataset.concepts[slug]) return;
      // Immediately prefetch note HTML on hover so clicking opens in 0 ms
      prefetchNote(slug);
      clearTimers();
      const rect = el.getBoundingClientRect();
      openTimer.current = window.setTimeout(() => {
        setHover({
          slug,
          rect: { left: rect.left, top: rect.top, bottom: rect.bottom, width: rect.width },
        });
      }, 220);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest(".hovercard")) {
        if (closeTimer.current) {
          window.clearTimeout(closeTimer.current);
          closeTimer.current = null;
        }
        return;
      }

      const mapLink = target?.closest<HTMLAnchorElement>('a[href^="#/map/"]');
      if (mapLink) {
        const href = mapLink.getAttribute("href") || "";
        const mapSlug = href.replace(/^#\/map\//, "").split(/[?#]/)[0];
        if (mapSlug && dataset.maps[mapSlug]) {
          prefetchMap(mapSlug);
        }
      }

      const link = target?.closest<HTMLElement>(
        "a[data-slug], a.wikilink, a.prereq-chip, a.wikilink-row, a.backlink-item"
      );
      if (link?.dataset.slug) {
        scheduleOpen(link);
      }
    };

    const scheduleClose = () => {
      if (openTimer.current) {
        window.clearTimeout(openTimer.current);
        openTimer.current = null;
      }
      closeTimer.current = window.setTimeout(() => {
        setHover(null);
      }, 140);
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const related = e.relatedTarget as HTMLElement | null;
      if (related?.closest(".hovercard")) return;
      if (
        target?.closest(
          "a[data-slug], a.wikilink, a.prereq-chip, a.wikilink-row, a.backlink-item, .hovercard"
        )
      ) {
        scheduleClose();
      }
    };

    const onScrollOrHash = () => {
      clearTimers();
      setHover(null);
    };

    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);
    window.addEventListener("hashchange", onScrollOrHash);
    window.addEventListener("scroll", onScrollOrHash, true);

    return () => {
      clearTimers();
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("hashchange", onScrollOrHash);
      window.removeEventListener("scroll", onScrollOrHash, true);
    };
  }, [dataset]);

  if (!hover) return null;
  const concept = dataset.concepts[hover.slug];
  if (!concept) return null;

  const areaMeta = dataset.areas.find((a) => a.area === concept.area);
  const cardWidth = 340;
  const padding = 12;
  const left = Math.min(
    Math.max(padding, hover.rect.left),
    window.innerWidth - cardWidth - padding
  );
  const showAbove = hover.rect.bottom + 190 > window.innerHeight && hover.rect.top > 200;
  const top = showAbove ? Math.max(padding, hover.rect.top - 8) : hover.rect.bottom + 8;

  return (
    <div
      role="tooltip"
      class={`hovercard ${showAbove ? "is-above" : ""}`}
      style={{ left: `${left}px`, top: `${top}px`, width: `${cardWidth}px` }}
    >
      <div class="hovercard-meta">
        <span class="area-dot" style={{ backgroundColor: areaMeta?.color || "#94a3b8" }} />
        <span>{areaMeta?.label || concept.area}</span>
      </div>
      <div class="hovercard-title">{concept.title}</div>
      {concept.summary && <p class="hovercard-summary">{concept.summary}</p>}
      {concept.prerequisites.length > 0 && (
        <div class="hovercard-prereqs">
          <span>{t.hover.prereqs}</span>{" "}
          {concept.prerequisites
            .map((p) => dataset.concepts[p]?.title || p)
            .slice(0, 3)
            .join(" · ")}
        </div>
      )}
    </div>
  );
}
