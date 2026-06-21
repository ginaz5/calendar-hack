import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enUi from "./locales/en/ui.json";
import zhTWUi from "./locales/zh-TW/ui.json";

export type Language = "en" | "zh-TW";

export const SUPPORTED_LANGUAGES: Language[] = ["en", "zh-TW"];

// Map a raw navigator.language string onto a supported language.
export function detectLanguage(raw: string | undefined): Language {
  if (!raw) return "en";
  const lower = raw.toLowerCase();
  // zh-TW, zh-Hant, zh-HK, zh-MO all use Traditional Chinese.
  if (
    lower.startsWith("zh-tw") ||
    lower.startsWith("zh-hant") ||
    lower.startsWith("zh-hk") ||
    lower.startsWith("zh-mo")
  ) {
    return "zh-TW";
  }
  return "en";
}

// Choose the initial language from the `l` URL query param (so deep links and the
// About route render correctly on a cold load, before App mounts), then fall back
// to the browser locale.
function initialLanguage(): Language {
  if (typeof window !== "undefined") {
    const fromUrl = new URLSearchParams(window.location.search).get("l");
    if (fromUrl === "en" || fromUrl === "zh-TW") return fromUrl;
    return detectLanguage(window.navigator?.language);
  }
  return "en";
}

i18n.use(initReactI18next).init({
  resources: {
    en: { ui: enUi },
    "zh-TW": { ui: zhTWUi },
  },
  lng: initialLanguage(),
  fallbackLng: "en",
  defaultNS: "ui",
  // Workout titles and some UI strings are used verbatim as keys; disable the
  // dot/colon separators so keys with punctuation are treated literally.
  keySeparator: false,
  nsSeparator: false,
  interpolation: { escapeValue: false },
});

export default i18n;
