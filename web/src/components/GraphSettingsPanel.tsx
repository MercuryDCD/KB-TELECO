import { useMemo, useState } from "preact/hooks";
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, RotateCcw, Trash2, X } from "lucide-preact";
import type { AreaGroup, GraphNode } from "../types";
import type {
  AreaHullBorderStyle,
  AreaOverride,
  GraphGroupRule,
  GraphGroupingMode,
  GraphSettings,
} from "../store/useGraphSettings";
import { useI18n } from "../i18n";
import {
  countGroupRuleMatches,
  getNodeCommunityIds,
  type EffectiveAreaGroup,
  type GraphQueryContext,
} from "./graph/graphLayout";

interface GraphSettingsPanelProps {
  open: boolean;
  settings: GraphSettings;
  areas: AreaGroup[];
  communities: EffectiveAreaGroup[];
  nodes: GraphNode[];
  queryContext: GraphQueryContext;
  enabledAreas: Record<string, boolean>;
  groupQueryPlaceholder?: string;
  onToggleArea: (area: string) => void;
  onUpdate: (patch: Partial<GraphSettings>) => void;
  onReset: () => void;
  onClose: () => void;
}

interface GraphSliderProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  disabled?: boolean;
  format?: (v: number) => string;
  onChange: (v: number) => void;
}

function GraphSlider({
  id,
  label,
  value,
  min,
  max,
  step,
  disabled = false,
  format = (v) => String(v),
  onChange,
}: GraphSliderProps) {
  const display = format(value);
  return (
    <div class={`graph-slider-row ${disabled ? "is-disabled" : ""}`}>
      <div class="graph-slider-head">
        <label for={id}>{label}</label>
        <span class="graph-slider-val">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-valuetext={display}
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

const GROUP_RULE_COLORS = [
  "#f59e0b",
  "#ec4899",
  "#06b6d4",
  "#84cc16",
  "#8b5cf6",
  "#f97316",
  "#14b8a6",
  "#e11d48",
];

export function GraphSettingsPanel({
  open,
  settings,
  areas,
  communities,
  nodes,
  queryContext,
  enabledAreas,
  groupQueryPlaceholder,
  onToggleArea,
  onUpdate,
  onReset,
  onClose,
}: GraphSettingsPanelProps) {
  const { t } = useI18n();
  const [draftLabels, setDraftLabels] = useState<Record<string, string>>({});
  const borderOptions: Array<{ value: AreaHullBorderStyle; label: string }> = [
    { value: "dashed", label: t.graphSettings.borderDashed },
    { value: "solid", label: t.graphSettings.borderSolid },
    { value: "none", label: t.graphSettings.borderNone },
  ];
  const segmentOptions: Array<{ value: GraphGroupingMode; label: string }> = [
    { value: "area", label: t.graph.modeArea },
    { value: "subject", label: t.graph.modeSubject },
    { value: "status", label: t.graph.modeStatus },
  ];

  const groupMatchCounts = useMemo(
    () => countGroupRuleMatches(nodes, settings.groups, queryContext),
    [nodes, settings.groups, queryContext]
  );

  const communityCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const n of nodes) {
      for (const id of getNodeCommunityIds(n, settings.groupingMode)) {
        map.set(id, (map.get(id) ?? 0) + 1);
      }
    }
    return map;
  }, [nodes, settings.groupingMode]);

  if (!open) return null;

  const hasOverrides = Object.keys(settings.areaOverrides).length > 0;

  const addGroupRule = () => {
    const color = GROUP_RULE_COLORS[settings.groups.length % GROUP_RULE_COLORS.length];
    const nextRule: GraphGroupRule = {
      id: `grp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      query: "",
      color,
      enabled: true,
    };
    onUpdate({ groups: [...settings.groups, nextRule] });
  };

  const updateGroupRule = (id: string, patch: Partial<GraphGroupRule>) => {
    onUpdate({
      groups: settings.groups.map((g) => (g.id === id ? { ...g, ...patch } : g)),
    });
  };

  const moveGroupRule = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= settings.groups.length) return;
    const next = [...settings.groups];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    onUpdate({ groups: next });
  };

  const removeGroupRule = (id: string) => {
    onUpdate({ groups: settings.groups.filter((g) => g.id !== id) });
  };

  const updateAreaOverride = (baseArea: AreaGroup, patch: Partial<AreaOverride>) => {
    const current = settings.areaOverrides[baseArea.area] ?? {};
    const nextEntry: AreaOverride = { ...current, ...patch };

    if (nextEntry.label !== undefined) {
      const trimmed = nextEntry.label.trim();
      if (!trimmed || trimmed === baseArea.label) {
        delete nextEntry.label;
      }
    }
    if (
      nextEntry.color !== undefined &&
      nextEntry.color.toLowerCase() === baseArea.color.toLowerCase()
    ) {
      delete nextEntry.color;
    }
    if (nextEntry.showHull === true) {
      delete nextEntry.showHull;
    }

    const nextOverrides = { ...settings.areaOverrides };
    if (
      nextEntry.label === undefined &&
      nextEntry.color === undefined &&
      nextEntry.showHull === undefined
    ) {
      delete nextOverrides[baseArea.area];
    } else {
      nextOverrides[baseArea.area] = nextEntry;
    }
    onUpdate({ areaOverrides: nextOverrides });
  };

  const handleResetAll = () => {
    setDraftLabels({});
    onReset();
  };

  const handleResetSubareas = () => {
    setDraftLabels({});
    onUpdate({ areaOverrides: {} });
  };

  return (
    <aside class="graph-settings-drawer" aria-label={t.graphSettings.aria}>
      <div class="graph-settings-head">
        <span>{t.graphSettings.title}</span>
        <div class="graph-settings-head-actions">
          <button
            type="button"
            class="icon-btn-xs"
            onClick={handleResetAll}
            title={t.graphSettings.restoreDefaults}
            aria-label={t.graphSettings.restoreDefaults}
          >
            <RotateCcw size={12} />
          </button>
          <button
            type="button"
            class="icon-btn-xs"
            onClick={onClose}
            title={t.graphSettings.close}
            aria-label={t.graphSettings.close}
          >
            <X size={13} />
          </button>
        </div>
      </div>

      <div class="graph-settings-scroll">
        <details class="graph-settings-group">
          <summary>{t.graphSettings.filters}</summary>
          <div class="graph-settings-content">
            <label class="graph-toggle-row">
              <span>{t.graphSettings.showWikilinks}</span>
              <input
                type="checkbox"
                checked={settings.showGeneralLinks}
                onChange={(e) =>
                  onUpdate({ showGeneralLinks: (e.target as HTMLInputElement).checked })
                }
              />
            </label>
            <label class="graph-toggle-row">
              <span>{t.graphSettings.prereqArrows}</span>
              <input
                type="checkbox"
                checked={settings.showArrows}
                onChange={(e) =>
                  onUpdate({ showArrows: (e.target as HTMLInputElement).checked })
                }
              />
            </label>
            <label class="graph-toggle-row">
              <span>{t.graphSettings.orphanNodes}</span>
              <input
                type="checkbox"
                checked={settings.showOrphans}
                onChange={(e) =>
                  onUpdate({ showOrphans: (e.target as HTMLInputElement).checked })
                }
              />
            </label>
          </div>
        </details>

        <details class="graph-settings-group">
          <summary>{t.graphSettings.groups}</summary>
          <div class="graph-settings-content">
            <div class="graph-groups-head">
              <span class="graph-groups-hint">{t.graphSettings.firstMatchHint}</span>
              <button type="button" class="graph-add-group-btn" onClick={addGroupRule}>
                <Plus size={12} />
                <span>{t.graphSettings.newGroup}</span>
              </button>
            </div>

            {settings.groups.length > 0 && (
              <div class="graph-group-list">
                {settings.groups.map((rule, idx) => {
                  const matches = groupMatchCounts.get(rule.id) ?? 0;
                  return (
                    <div
                      key={rule.id}
                      class={`graph-group-row ${rule.enabled ? "" : "is-disabled-rule"}`}
                    >
                      <label
                        class="graph-subarea-swatch"
                        style={{ backgroundColor: rule.color }}
                        title="Change group color"
                      >
                        <input
                          type="color"
                          value={rule.color}
                          aria-label={`Color for group ${idx + 1}`}
                          onInput={(e) =>
                            updateGroupRule(rule.id, {
                              color: (e.target as HTMLInputElement).value,
                            })
                          }
                        />
                      </label>

                      <input
                        type="text"
                        class="graph-subarea-name-input graph-group-query-input"
                        value={rule.query}
                        placeholder={groupQueryPlaceholder || "status:seed, area:example"}
                        maxLength={120}
                        aria-label={t.graphSettings.queryForGroup(idx + 1)}
                        onInput={(e) =>
                          updateGroupRule(rule.id, {
                            query: (e.target as HTMLInputElement).value,
                          })
                        }
                      />

                      <span class="graph-group-count" title="Nodes colored by this rule">
                        {matches}
                      </span>

                      <div class="graph-group-actions">
                        <button
                          type="button"
                          class="icon-btn-xs"
                          disabled={idx === 0}
                          onClick={() => moveGroupRule(idx, -1)}
                          title="Move rule up"
                          aria-label={`Move group ${idx + 1} up`}
                        >
                          <ArrowUp size={11} />
                        </button>
                        <button
                          type="button"
                          class="icon-btn-xs"
                          disabled={idx === settings.groups.length - 1}
                          onClick={() => moveGroupRule(idx, 1)}
                          title="Move rule down"
                          aria-label={`Move group ${idx + 1} down`}
                        >
                          <ArrowDown size={11} />
                        </button>
                        <button
                          type="button"
                          class={`icon-btn-xs ${rule.enabled ? "is-active" : ""}`}
                          onClick={() => updateGroupRule(rule.id, { enabled: !rule.enabled })}
                          title={rule.enabled ? "Disable rule" : "Enable rule"}
                          aria-label={rule.enabled ? "Disable group rule" : "Enable group rule"}
                          aria-pressed={rule.enabled}
                        >
                          {rule.enabled ? <Eye size={11} /> : <EyeOff size={11} />}
                        </button>
                        <button
                          type="button"
                          class="icon-btn-xs"
                          onClick={() => removeGroupRule(rule.id)}
                          title="Delete rule"
                          aria-label={`Delete group ${idx + 1}`}
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <p class="graph-groups-syntax">
              Tokens: <code>area:</code> <code>status:</code> <code>map:</code> <code>source:</code>{" "}
              <code>-negate</code> <code>OR</code>
            </p>
          </div>
        </details>

        <details class="graph-settings-group">
          <summary>{t.graphSettings.segmentation}</summary>
          <div class="graph-settings-content">
            <div class="graph-segmented-row">
              <span>{t.graphSettings.segmentBy}</span>
              <div class="graph-segmented-group" role="group" aria-label={t.graph.segmentationAria}>
                {segmentOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    class={`graph-seg-btn ${
                      settings.groupingMode === opt.value ? "is-active" : ""
                    }`}
                    onClick={() => onUpdate({ groupingMode: opt.value })}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <label class="graph-toggle-row">
              <span>Show community regions</span>
              <input
                type="checkbox"
                checked={settings.showAreaHulls}
                onChange={(e) =>
                  onUpdate({ showAreaHulls: (e.target as HTMLInputElement).checked })
                }
              />
            </label>
            <label class={`graph-toggle-row ${!settings.showAreaHulls ? "is-disabled" : ""}`}>
              <span>Show region titles</span>
              <input
                type="checkbox"
                checked={settings.showAreaLabels}
                disabled={!settings.showAreaHulls}
                onChange={(e) =>
                  onUpdate({ showAreaLabels: (e.target as HTMLInputElement).checked })
                }
              />
            </label>
            <label class={`graph-toggle-row ${!settings.showAreaHulls ? "is-disabled" : ""}`}>
              <span>Include bridge nodes</span>
              <input
                type="checkbox"
                checked={
                  settings.groupingMode === "subject"
                    ? settings.includeSecondaryInSubjectHulls
                    : settings.includeSecondaryInHulls
                }
                disabled={!settings.showAreaHulls}
                onChange={(e) => {
                  const checked = (e.target as HTMLInputElement).checked;
                  onUpdate(
                    settings.groupingMode === "subject"
                      ? { includeSecondaryInSubjectHulls: checked }
                      : { includeSecondaryInHulls: checked }
                  );
                }}
              />
            </label>

            <div class={`graph-segmented-row ${!settings.showAreaHulls ? "is-disabled" : ""}`}>
              <span>{t.graphSettings.regionBorder}</span>
              <div class="graph-segmented-group" role="group" aria-label={t.graphSettings.regionBorder}>
                {borderOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    disabled={!settings.showAreaHulls}
                    class={`graph-seg-btn ${
                      settings.areaHullBorder === opt.value ? "is-active" : ""
                    }`}
                    onClick={() => onUpdate({ areaHullBorder: opt.value })}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <GraphSlider
              id="gs-area-spread"
              label="Cluster separation"
              value={settings.areaSpread}
              min={60}
              max={480}
              step={10}
              format={(v) => `${v}px`}
              onChange={(v) => onUpdate({ areaSpread: v })}
            />
            <GraphSlider
              id="gs-hull-pad"
              label="Region padding"
              value={settings.areaHullPadding}
              min={14}
              max={64}
              step={2}
              disabled={!settings.showAreaHulls}
              format={(v) => `${v}px`}
              onChange={(v) => onUpdate({ areaHullPadding: v })}
            />
            <GraphSlider
              id="gs-hull-opacity"
              label="Fill opacity"
              value={settings.areaHullOpacity}
              min={0}
              max={0.28}
              step={0.02}
              disabled={!settings.showAreaHulls}
              format={(v) => `${Math.round(v * 100)}%`}
              onChange={(v) => onUpdate({ areaHullOpacity: v })}
            />
            <GraphSlider
              id="gs-area-label-size"
              label="Title size"
              value={settings.areaLabelSize}
              min={9}
              max={16}
              step={1}
              disabled={!settings.showAreaHulls || !settings.showAreaLabels}
              format={(v) => `${v}px`}
              onChange={(v) => onUpdate({ areaLabelSize: v })}
            />

            {settings.groupingMode === "area" ? (
              <>
                <div class="graph-subarea-header">
                  <span>Customize areas</span>
                  {hasOverrides && (
                    <button
                      type="button"
                      class="graph-inline-reset"
                      onClick={handleResetSubareas}
                      title="Reset area names, colors, and region visibility"
                    >
                      Reset
                    </button>
                  )}
                </div>

                <div class="graph-subarea-list">
                  {areas.map((a) => {
                    const active = enabledAreas[a.area] ?? true;
                    const ov = settings.areaOverrides[a.area];
                    const effectiveColor = ov?.color ?? a.color;
                    const hullVisible = ov?.showHull ?? true;
                    const inputValue = draftLabels[a.area] ?? ov?.label ?? a.label;

                    return (
                      <div key={a.area} class={`graph-subarea-row ${active ? "" : "is-hidden-nodes"}`}>
                        <label
                          class="graph-subarea-swatch"
                          style={{ backgroundColor: effectiveColor }}
                          title={`Change color for ${ov?.label ?? a.label}`}
                        >
                          <input
                            type="color"
                            value={effectiveColor}
                            aria-label={`Color for ${a.label}`}
                            onInput={(e) =>
                              updateAreaOverride(a, {
                                color: (e.target as HTMLInputElement).value,
                              })
                            }
                          />
                        </label>

                        <input
                          type="text"
                          class="graph-subarea-name-input"
                          value={inputValue}
                          placeholder={a.label}
                          maxLength={60}
                          aria-label={`Rename ${a.label}`}
                          onInput={(e) => {
                            const val = (e.target as HTMLInputElement).value;
                            setDraftLabels((prev) => ({ ...prev, [a.area]: val }));
                            if (val.trim().length > 0) {
                              updateAreaOverride(a, { label: val });
                            }
                          }}
                          onBlur={(e) => {
                            const val = (e.target as HTMLInputElement).value;
                            setDraftLabels((prev) => {
                              const next = { ...prev };
                              delete next[a.area];
                              return next;
                            });
                            updateAreaOverride(a, { label: val });
                          }}
                        />

                        <button
                          type="button"
                          class={`icon-btn-xs graph-subarea-hull-btn ${
                            hullVisible && settings.showAreaHulls ? "is-active" : ""
                          }`}
                          disabled={!settings.showAreaHulls}
                          onClick={() => updateAreaOverride(a, { showHull: !hullVisible })}
                          title={
                            hullVisible ? "Hide this area region" : "Show this area region"
                          }
                          aria-label={
                            hullVisible
                              ? `Hide region for ${a.label}`
                              : `Show region for ${a.label}`
                          }
                          aria-pressed={hullVisible}
                        >
                          {hullVisible ? <Eye size={12} /> : <EyeOff size={12} />}
                        </button>

                        <input
                          type="checkbox"
                          checked={active}
                          onChange={() => onToggleArea(a.area)}
                          title={active ? "Hide nodes in this area" : "Show nodes in this area"}
                          aria-label={`Include ${a.label} nodes`}
                        />
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <>
                <div class="graph-subarea-header">
                  <span>
                    {settings.groupingMode === "subject" ? "Subjects (Maps)" : "Concept Status"}
                  </span>
                </div>
                <div class="graph-community-legend">
                  {communities.map((c) => (
                    <div key={c.area} class="graph-community-legend-row">
                      <span class="area-dot" style={{ backgroundColor: c.color }} />
                      <span class="graph-community-legend-name">{c.label}</span>
                      <span class="graph-group-count">{communityCounts.get(c.area) ?? 0}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </details>

        <details class="graph-settings-group">
          <summary>{t.graphSettings.display}</summary>
          <div class="graph-settings-content">
            <GraphSlider
              id="gs-fade"
              label="Text fade threshold"
              value={settings.textFadeThreshold}
              min={0.2}
              max={1.8}
              step={0.05}
              format={(v) => `${v.toFixed(2)}x`}
              onChange={(v) => onUpdate({ textFadeThreshold: v })}
            />
            <GraphSlider
              id="gs-max-label"
              label="Max label length"
              value={settings.maxLabelLength}
              min={10}
              max={44}
              step={2}
              format={(v) => `${v} ch`}
              onChange={(v) => onUpdate({ maxLabelLength: v })}
            />
            <label class="graph-toggle-row">
              <span>Hide overlapping labels</span>
              <input
                type="checkbox"
                checked={settings.preventLabelOverlap}
                onChange={(e) =>
                  onUpdate({ preventLabelOverlap: (e.target as HTMLInputElement).checked })
                }
              />
            </label>
            <GraphSlider
              id="gs-node-size"
              label="Node size"
              value={settings.nodeSizeScale}
              min={0.5}
              max={1.8}
              step={0.05}
              format={(v) => `${v.toFixed(2)}x`}
              onChange={(v) => onUpdate({ nodeSizeScale: v })}
            />
            <GraphSlider
              id="gs-link-thick"
              label="Link thickness"
              value={settings.linkThickness}
              min={0.4}
              max={2.5}
              step={0.1}
              format={(v) => `${v.toFixed(1)}x`}
              onChange={(v) => onUpdate({ linkThickness: v })}
            />
            <GraphSlider
              id="gs-wikilink-opacity"
              label="Wikilink opacity"
              value={settings.wikilinkOpacity}
              min={0}
              max={1}
              step={0.05}
              disabled={!settings.showGeneralLinks}
              format={(v) => `${Math.round(v * 100)}%`}
              onChange={(v) => onUpdate({ wikilinkOpacity: v })}
            />
          </div>
        </details>

        <details class="graph-settings-group">
          <summary>{t.graphSettings.forces}</summary>
          <div class="graph-settings-content">
            <GraphSlider
              id="gs-area-cluster"
              label="Area clustering"
              value={settings.areaClusterStrength}
              min={0}
              max={0.6}
              step={0.01}
              format={(v) => v.toFixed(2)}
              onChange={(v) => onUpdate({ areaClusterStrength: v })}
            />
            <GraphSlider
              id="gs-center"
              label="Center force"
              value={settings.centerStrength}
              min={0}
              max={0.3}
              step={0.01}
              format={(v) => v.toFixed(2)}
              onChange={(v) => onUpdate({ centerStrength: v })}
            />
            <GraphSlider
              id="gs-repel"
              label="Repel force"
              value={settings.repelStrength}
              min={60}
              max={1200}
              step={10}
              onChange={(v) => onUpdate({ repelStrength: v })}
            />
            <GraphSlider
              id="gs-link-strength"
              label="Link force"
              value={settings.linkStrength}
              min={0.1}
              max={1.5}
              step={0.05}
              format={(v) => v.toFixed(2)}
              onChange={(v) => onUpdate({ linkStrength: v })}
            />
            <GraphSlider
              id="gs-link-dist"
              label="Link distance"
              value={settings.linkDistance}
              min={50}
              max={260}
              step={5}
              format={(v) => `${v}px`}
              onChange={(v) => onUpdate({ linkDistance: v })}
            />
            <GraphSlider
              id="gs-collide"
              label="Node spacing"
              value={settings.collideRadius}
              min={12}
              max={64}
              step={2}
              format={(v) => `${v}px`}
              onChange={(v) => onUpdate({ collideRadius: v })}
            />
          </div>
        </details>
      </div>
    </aside>
  );
}
