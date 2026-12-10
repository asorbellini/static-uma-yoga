import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { NAMESPACES, resources } from "./resources.js";
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES, getLanguageFromPath } from "./languages.js";

// The URL is the single source of truth for the language: no browser detection
// and no persistence. The initial language comes from the current pathname so the
// first render is already correct; LanguageSync keeps it updated on navigation.
const initialLanguage =
  typeof window !== "undefined" ? getLanguageFromPath(window.location.pathname) : DEFAULT_LANGUAGE;

i18n.use(initReactI18next).init({
  resources,
  lng: initialLanguage,
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: SUPPORTED_LANGUAGES,
  ns: NAMESPACES,
  defaultNS: "common",
  initAsync: false,
  interpolation: { escapeValue: false },
});

export default i18n;
