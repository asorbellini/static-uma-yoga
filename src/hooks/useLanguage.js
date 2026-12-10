import { useCallback } from "react";
import { useLocation } from "react-router-dom";
import { LANGUAGE_META, getLanguageFromPath, localizePath } from "../i18n/languages.js";

/** Current language, derived from the URL. */
export function useCurrentLanguage() {
  const { pathname } = useLocation();
  return getLanguageFromPath(pathname);
}

/** Returns a function that prefixes internal paths with the current language. */
export function useLocalizedPath() {
  const lang = useCurrentLanguage();
  return useCallback((path) => localizePath(path, lang), [lang]);
}

/** BCP 47 locale for date formatting in the current language (e.g. "en-US"). */
export function useDateLocale() {
  return LANGUAGE_META[useCurrentLanguage()].dateLocale;
}
