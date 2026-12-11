// Guards the content translations: every Italian entry in src/data/ must have
// an English and a Spanish overlay with all translatable fields filled in.
// When this fails after adding content, add the missing texts to
// src/data/i18n/<lang>/<dataset>.json (see src/i18n/dataSchemas.js).
import retreats from '../retreats.json';
import members from '../members.json';
import lastreviews from '../lastreviews.json';
import gallery from '../gallery.json';
import enRetreats from '../i18n/en/retreats.json';
import esRetreats from '../i18n/es/retreats.json';
import enMembers from '../i18n/en/members.json';
import esMembers from '../i18n/es/members.json';
import enLastreviews from '../i18n/en/lastreviews.json';
import esLastreviews from '../i18n/es/lastreviews.json';
import enGallery from '../i18n/en/gallery.json';
import esGallery from '../i18n/es/gallery.json';
import {
  DATA_SCHEMAS,
  collectTranslatablePaths,
  findMissingTranslations,
  getAtPath,
  toPattern,
} from '../../i18n/dataSchemas.js';
import { mergeLocalized } from '../../i18n/localizeData.js';

const DATASETS = {
  retreats: { entries: retreats, overlays: { en: enRetreats, es: esRetreats } },
  members: { entries: members, overlays: { en: enMembers, es: esMembers } },
  lastreviews: { entries: lastreviews, overlays: { en: enLastreviews, es: esLastreviews } },
  gallery: { entries: gallery, overlays: { en: enGallery, es: esGallery } },
};

// Sequence of HTML tag names ("<b>", "</b>", ...) in a string.
const tagsOf = (text) => (text.match(/<\/?[a-z][a-z0-9]*/gi) ?? []).map((tag) => tag.toLowerCase());

// Concrete paths of every string value in an entry.
const stringPaths = (value, path = []) => {
  if (typeof value === 'string') return [path];
  if (value === null || typeof value !== 'object') return [];
  return Object.entries(value).flatMap(([key, child]) =>
    stringPaths(child, [...path, Array.isArray(value) ? Number(key) : key])
  );
};

describe.each(Object.entries(DATASETS))('%s translations', (name, { entries, overlays }) => {
  const { keyField, translatable, optional } = DATA_SCHEMAS[name];
  const keys = entries.map((entry) => entry[keyField]);

  test(`every entry has a unique, non-empty "${keyField}"`, () => {
    keys.forEach((key) => expect(typeof key === 'string' && key.length > 0).toBe(true));
    expect(new Set(keys).size).toBe(keys.length);
  });

  describe.each(Object.entries(overlays))('%s', (lang, overlay) => {
    test('every entry has all translatable fields translated', () => {
      const missing = entries.flatMap((entry) =>
        findMissingTranslations(entry, overlay[entry[keyField]], translatable).map(
          (path) => `${entry[keyField]}: ${path}`
        )
      );
      expect(missing).toEqual([]);
    });

    test('has no overlay for entries that do not exist', () => {
      expect(Object.keys(overlay).filter((key) => !keys.includes(key))).toEqual([]);
    });

    test('keeps the HTML tags of the Italian text', () => {
      const mismatches = entries.flatMap((entry) =>
        collectTranslatablePaths(entry, translatable)
          .filter((path) => {
            const translated = getAtPath(overlay[entry[keyField]], path);
            return typeof translated === 'string' && tagsOf(translated).join() !== tagsOf(getAtPath(entry, path)).join();
          })
          .map((path) => `${entry[keyField]}: ${path.join('.')}`)
      );
      expect(mismatches).toEqual([]);
    });

    test('only overrides translatable or optional text fields', () => {
      const allowed = new Set([...translatable, ...(optional ?? [])]);
      const changed = entries.flatMap((entry) => {
        const localized = mergeLocalized(entry, overlay[entry[keyField]]);
        return stringPaths(entry)
          .filter((path) => !allowed.has(toPattern(path)) && getAtPath(localized, path) !== getAtPath(entry, path))
          .map((path) => `${entry[keyField]}: ${path.join('.')}`);
      });
      expect(changed).toEqual([]);
    });
  });
});
