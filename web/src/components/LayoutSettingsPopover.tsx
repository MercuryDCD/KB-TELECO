import { useEffect, useRef } from "preact/hooks";
import { RotateCcw, X } from "lucide-preact";
import type { VisualStyle } from "../types";
import { useI18n } from "../i18n";
import {
  MAX_LOCAL_GRAPH_HEIGHT,
  MIN_LOCAL_GRAPH_HEIGHT,
  type LayoutPrefs,
} from "../store/useLayoutPrefs";

interface LayoutSettingsPopoverProps {
  open: boolean;
  prefs: LayoutPrefs;
  visualStyle: VisualStyle;
  hasInspector: boolean;
  onUpdate: (patch: Partial<LayoutPrefs>) => void;
  onChangeVisualStyle: (style: VisualStyle) => void;
  onReset: () => void;
  onClose: () => void;
}

interface RangeControlProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  disabled?: boolean;
  onChange: (value: number) => void;
}

function RangeControl({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  disabled = false,
  onChange,
}: RangeControlProps) {
  return (
    <div class={`layout-control ${disabled ? "is-disabled" : ""}`}>
      <div class="layout-control-head">
        <label for={id}>{label}</label>
        <span class="layout-control-val">
          {value}
          {unit}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-valuetext={`${value}${unit}`}
        style={
          {
            "--attr-min": min,
            "--attr-max": max,
            "--control-value": value,
          } as Record<string, string | number>
        }
        onInput={(e) => onChange(Number((e.target as HTMLInputElement).value))}
      />
    </div>
  );
}

export function LayoutSettingsPopover({
  open,
  prefs,
  visualStyle,
  hasInspector,
  onUpdate,
  onChangeVisualStyle,
  onReset,
  onClose,
}: LayoutSettingsPopoverProps) {
  const { t } = useI18n();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (panelRef.current?.contains(target)) return;
      if (target?.closest("[data-layout-trigger]")) return;
      onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div ref={panelRef} class="layout-popover" role="dialog" aria-label={t.layout.aria}>
      <div class="layout-popover-head">
        <span>{t.layout.title}</span>
        <button type="button" class="icon-btn-xs" onClick={onClose} aria-label={t.layout.close}>
          <X size={13} />
        </button>
      </div>

      <div class="layout-popover-body">
        <div class="layout-section-label">{t.layout.appearance}</div>

        <div class="layout-style-switch" role="group" aria-label={t.layout.visualStyleAria}>
          <button
            type="button"
            class={`layout-style-btn ${visualStyle === "ethereal" ? "is-active" : ""}`}
            aria-pressed={visualStyle === "ethereal"}
            onClick={() => onChangeVisualStyle("ethereal")}
          >
            Ethereal
          </button>
          <button
            type="button"
            class={`layout-style-btn ${visualStyle === "tactile" ? "is-active" : ""}`}
            aria-pressed={visualStyle === "tactile"}
            onClick={() => onChangeVisualStyle("tactile")}
          >
            Tactile
          </button>
          <button
            type="button"
            class={`layout-style-btn ${visualStyle === "classic" ? "is-active" : ""}`}
            aria-pressed={visualStyle === "classic"}
            onClick={() => onChangeVisualStyle("classic")}
          >
            Classic
          </button>
        </div>

        <div class="layout-section-label">{t.layout.noteContent}</div>

        <RangeControl
          id="pref-note-width"
          label={t.layout.noteWidth}
          value={prefs.noteMaxWidthCh}
          min={68}
          max={140}
          step={2}
          unit="ch"
          disabled={prefs.noteFullWidth}
          onChange={(v) => onUpdate({ noteMaxWidthCh: v })}
        />

        <label class="layout-check-row">
          <input
            type="checkbox"
            checked={prefs.noteFullWidth}
            onChange={(e) => onUpdate({ noteFullWidth: (e.target as HTMLInputElement).checked })}
          />
          <span>{t.layout.fullWidth}</span>
        </label>

        <RangeControl
          id="pref-note-font"
          label={t.layout.fontSize}
          value={prefs.noteFontSizePx}
          min={14}
          max={20}
          step={1}
          unit="px"
          onChange={(v) => onUpdate({ noteFontSizePx: v })}
        />

        <div class="layout-section-label">{t.layout.workspacePanels}</div>

        <div class="layout-toggle-grid">
          <label class="layout-check-row">
            <input
              type="checkbox"
              checked={!prefs.leftCollapsed}
              onChange={(e) =>
                onUpdate({ leftCollapsed: !(e.target as HTMLInputElement).checked })
              }
            />
            <span>{t.layout.leftSidebar}</span>
          </label>
          {hasInspector && (
            <label class="layout-check-row">
              <input
                type="checkbox"
                checked={!prefs.rightCollapsed}
                onChange={(e) =>
                  onUpdate({ rightCollapsed: !(e.target as HTMLInputElement).checked })
                }
              />
              <span>{t.layout.rightPanel}</span>
            </label>
          )}
        </div>

        <RangeControl
          id="pref-left-width"
          label={t.layout.leftWidth}
          value={prefs.leftWidth}
          min={200}
          max={440}
          step={8}
          unit="px"
          disabled={prefs.leftCollapsed}
          onChange={(v) => onUpdate({ leftWidth: v })}
        />

        {hasInspector && (
          <>
            <RangeControl
              id="pref-right-width"
              label={t.layout.rightWidth}
              value={prefs.rightWidth}
              min={240}
              max={520}
              step={8}
              unit="px"
              disabled={prefs.rightCollapsed}
              onChange={(v) => onUpdate({ rightWidth: v })}
            />
            <RangeControl
              id="pref-local-graph-h"
              label={t.layout.localGraphHeight}
              value={prefs.localGraphHeight}
              min={MIN_LOCAL_GRAPH_HEIGHT}
              max={MAX_LOCAL_GRAPH_HEIGHT}
              step={10}
              unit="px"
              disabled={prefs.rightCollapsed}
              onChange={(v) => onUpdate({ localGraphHeight: v })}
            />
          </>
        )}
      </div>

      <div class="layout-popover-foot">
        <button type="button" class="btn-secondary btn-xs" onClick={onReset}>
          <RotateCcw size={12} />
          <span>{t.layout.resetLayout}</span>
        </button>
      </div>
    </div>
  );
}
