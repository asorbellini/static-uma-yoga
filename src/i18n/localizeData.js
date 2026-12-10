// Pure helpers to localize the content in src/data/.
// The Italian JSON files are the single source of truth for structure and
// non-text fields; translation overlays (src/data/i18n/<lang>/*.json) only
// carry text, keyed by a stable entry key. No React imports, so the helpers
// can be shared by hooks, tests and Node scripts.

import { DEFAULT_LANGUAGE } from "./languages.js";

const isPlainObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

/**
 * Deep-merges a translation overlay onto an Italian value.
 * - The base value decides the shape: keys or items missing from the base are ignored.
 * - Arrays are merged by index; missing overlay items fall back to the base item.
 * - Only strings are replaced, and only by non-empty strings. Numbers, booleans
 *   and any other non-text value always come from the base.
 */
export function mergeLocalized(base, overlay) {
  if (overlay === undefined || overlay === null) return base;

  if (Array.isArray(base)) {
    if (!Array.isArray(overlay)) return base;
    return base.map((item, index) => mergeLocalized(item, overlay[index]));
  }

  if (isPlainObject(base)) {
    if (!isPlainObject(overlay)) return base;
    const merged = {};
    for (const key of Object.keys(base)) merged[key] = mergeLocalized(base[key], overlay[key]);
    return merged;
  }

  if (typeof base === "string") {
    return typeof overlay === "string" && overlay.trim().length > 0 ? overlay : base;
  }

  return base;
}

/**
 * Localizes a list of Italian entries with an overlay object keyed by `getKey(entry)`.
 * Entries without an overlay are returned as they are (Italian fallback).
 */
export function localizeEntries(entries, overlayByKey, getKey) {
  if (!overlayByKey) return entries;
  return entries.map((entry) => mergeLocalized(entry, overlayByKey[getKey(entry)]));
}

/**
 * Builds a `(lang) => entries` accessor with a per-language cache, so every
 * call for the same language returns the same array reference.
 * `overlaysByLanguage` maps a language code to its overlay object.
 */
export function createLocalizedCollection(entries, overlaysByLanguage, getKey) {
  const cache = new Map();
  return (lang = DEFAULT_LANGUAGE) => {
    if (lang === DEFAULT_LANGUAGE || !overlaysByLanguage[lang]) return entries;
    if (!cache.has(lang)) cache.set(lang, localizeEntries(entries, overlaysByLanguage[lang], getKey));
    return cache.get(lang);
  };
}
