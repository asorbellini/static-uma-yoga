// Pure language/path helpers. No React or i18next imports so they can be
// shared by the app, the tests and Node scripts (sitemap generation).

export const DEFAULT_LANGUAGE = "it";
export const SUPPORTED_LANGUAGES = ["it", "en", "es"];
export const PREFIXED_LANGUAGES = SUPPORTED_LANGUAGES.filter((lang) => lang !== DEFAULT_LANGUAGE);

export const LANGUAGE_META = {
  it: { label: "IT", name: "Italiano", dateLocale: "it-IT", ogLocale: "it_IT" },
  en: { label: "EN", name: "English", dateLocale: "en-US", ogLocale: "en_US" },
  es: { label: "ES", name: "Español", dateLocale: "es-ES", ogLocale: "es_ES" },
};

const PREFIX_RE = new RegExp(`^/(${PREFIXED_LANGUAGES.join("|")})(?=/|$|[?#])`);

export const isSupportedLanguage = (lang) => SUPPORTED_LANGUAGES.includes(lang);

/** Language encoded in a pathname: "/en/..." -> "en", unprefixed -> "it". */
export function getLanguageFromPath(pathname = "/") {
  const match = PREFIX_RE.exec(pathname);
  return match ? match[1] : DEFAULT_LANGUAGE;
}

/** Removes a language prefix, keeping search and hash: "/en/contatti#x" -> "/contatti#x". */
export function stripLanguagePrefix(path = "/") {
  const stripped = path.replace(PREFIX_RE, "");
  if (stripped === "") return "/";
  return /^[?#]/.test(stripped) ? `/${stripped}` : stripped;
}

const isInternalPath = (path) => typeof path === "string" && path.startsWith("/") && !path.startsWith("//");

/**
 * Prefixes an internal, unprefixed (Italian) path with the given language.
 * External URLs, protocol-relative URLs, anchors and relative paths are returned unchanged.
 */
export function localizePath(path, lang = DEFAULT_LANGUAGE) {
  if (!isInternalPath(path)) return path;
  const basePath = stripLanguagePrefix(path);
  if (lang === DEFAULT_LANGUAGE || !isSupportedLanguage(lang)) return basePath;

  const [, pathname, suffix] = /^([^?#]*)(.*)$/.exec(basePath);
  return pathname === "/" ? `/${lang}${suffix}` : `/${lang}${pathname}${suffix}`;
}

/** Equivalent of the given (possibly prefixed) path in another language. */
export const getAlternatePath = (path, targetLang) => localizePath(stripLanguagePrefix(path), targetLang);
