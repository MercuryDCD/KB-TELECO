import { createContext } from "preact";
import { useContext } from "preact/hooks";
import type { StudyMap, SupportedLocale } from "../types";
import { EN_MESSAGES, type I18nMessages } from "./en";
import { ES_MESSAGES } from "./es";

const DICTIONARIES: Record<SupportedLocale, I18nMessages> = {
  en: EN_MESSAGES,
  es: ES_MESSAGES,
};

export function resolveLocale(raw?: string): SupportedLocale {
  const norm = String(raw || "en").trim().toLowerCase();
  if (norm.startsWith("es")) return "es";
  return "en";
}

export function getMessages(locale?: string): I18nMessages {
  return DICTIONARIES[resolveLocale(locale)];
}

export function formatMapPeriod(
  map: Pick<StudyMap, "category" | "period" | "semester">,
  t: I18nMessages,
  variant: "short" | "map" | "moc" = "short"
): string {
  if (map.category === "period" && map.period) {
    const { year, term } = map.period;
    if (year !== null && term !== null) return t.periods.yearTerm(year, term);
    if (year !== null) return t.periods.yearOnly(year);
    if (term !== null) return t.periods.termOnly(term);
  }
  if (map.semester) return map.semester;
  if (variant === "map") return t.periods.thematicMap;
  if (variant === "moc") return t.periods.thematicMoc;
  return t.periods.thematic;
}

export interface I18nContextValue {
  locale: SupportedLocale;
  t: I18nMessages;
}

export const I18nContext = createContext<I18nContextValue>({
  locale: "en",
  t: EN_MESSAGES,
});

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
