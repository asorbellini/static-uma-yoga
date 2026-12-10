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

/**
 * First supported language among the browser's preferred languages
 * (e.g. ["es-AR", "en"] -> "es"), or null when none is supported.
 */
export function detectPreferredLanguage(browserLanguages = []) {
  for (const tag of browserLanguages) {
    const primary = String(tag).toLowerCase().split("-")[0];
    if (isSupportedLanguage(primary)) return primary;
  }
  return null;
}

const BOT_UA_RE = /bot|crawl|spider|slurp|lighthouse|headless|preview/i;

/** True for crawlers and automated browsers, which must never get a language suggestion. */
export const isAutomatedAgent = (userAgent = "", webdriver = false) => Boolean(webdriver) || BOT_UA_RE.test(userAgent);

/**
 * Language to suggest to a visitor, or null.
 * Only suggested on Italian (unprefixed) pages, when the visitor has not chosen
 * or dismissed a language yet and their browser prefers another supported language.
 */
export function getSuggestedLanguage({ currentLanguage, browserLanguages, storedPreference, isAutomated }) {
  if (isAutomated || storedPreference || currentLanguage !== DEFAULT_LANGUAGE) return null;
  const preferred = detectPreferredLanguage(browserLanguages);
  return preferred && preferred !== currentLanguage ? preferred : null;
}
