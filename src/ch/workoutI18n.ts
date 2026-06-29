import type { Language } from "../i18n";
import { workoutsZhTW } from "../locales/zh-TW/workouts";

const TOKEN_RE = /\{[^}]*\}/g;
const PLACEHOLDER = "{}";

// Per-language workout-title dictionaries, keyed by the token-normalized
// English title (every `{...}` distance token collapsed to `{}`).
const dictionaries: Partial<Record<Language, Record<string, string>>> = {
  "zh-TW": workoutsZhTW,
};

// Collapse the distance tokens in a title to `{}` so variants like
// "Recovery {5:8}" and "Recovery {6:10}" share one dictionary key.
export function normalizeTitle(raw: string): string {
  return raw.replace(TOKEN_RE, PLACEHOLDER);
}

// Translate a workout title/description into `lang`, preserving the original
// `{...}` distance tokens so the existing render-time expansion still works.
// Falls back to the original English string when there is no translation or
// when the translation's placeholder count does not match (so distances are
// never dropped).
// Multi-line strings (e.g. structured workout descriptions) are translated
// line-by-line so each component can be looked up individually.
export function translateTitle(raw: string, lang: Language): string {
  if (lang === "en" || !raw) return raw;

  // Handle multi-line descriptions: translate each line independently.
  if (raw.includes("\n")) {
    return raw.split("\n").map((line) => translateTitle(line, lang)).join("\n");
  }

  const dict = dictionaries[lang];
  if (!dict) return raw;

  const key = normalizeTitle(raw);
  const template = dict[key];
  if (template === undefined) return raw;

  const tokens = raw.match(TOKEN_RE) ?? [];
  const placeholderCount = (template.match(/\{\}/g) ?? []).length;
  if (placeholderCount !== tokens.length) return raw;

  let i = 0;
  return template.replace(/\{\}/g, () => tokens[i++]);
}
