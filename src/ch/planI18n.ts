import type { Language } from "../i18n";
import { planDescriptionsZhTW } from "../locales/zh-TW/planDescriptions";

// Per-language plan-description dictionaries, keyed by plan id.
const dictionaries: Partial<Record<Language, Record<string, string>>> = {
  "zh-TW": planDescriptionsZhTW,
};

// Translate a plan's description into `lang`, keyed by plan id. Falls back to
// the original English description when there is no translation (e.g. removed
// plans, or ids not yet translated).
export function translatePlanDescription(
  planId: string,
  englishDesc: string,
  lang: Language,
): string {
  if (lang === "en") return englishDesc;
  const dict = dictionaries[lang];
  if (!dict) return englishDesc;
  return dict[planId] ?? englishDesc;
}
