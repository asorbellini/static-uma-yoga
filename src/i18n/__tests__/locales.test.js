// Guards the UI translations in src/locales/<lang>/<namespace>.json: every
// language must define exactly the same keys as Italian (the source language),
// with no empty strings, and keep the same inline tags and {{variables}} so
// <Trans>/interpolation render the same structure in every language.
import { NAMESPACES, resources } from '../resources.js';
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES } from '../languages.js';

const TRANSLATED_LANGUAGES = SUPPORTED_LANGUAGES.filter((lang) => lang !== DEFAULT_LANGUAGE);

// Flattens a nested object into { "a.b.0": "text" } (arrays are indexed).
const flatten = (value, prefix = '') => {
  if (value === null || typeof value !== 'object') return { [prefix]: value };
  return Object.entries(value).reduce(
    (acc, [key, child]) => ({ ...acc, ...flatten(child, prefix ? `${prefix}.${key}` : key) }),
    {}
  );
};

const tagsOf = (text) => (text.match(/<\/?[a-zA-Z][a-zA-Z0-9]*\s*\/?>/g) ?? []).map((tag) => tag.replace(/\s/g, '')).sort();
const variablesOf = (text) => (text.match(/{{\s*[\w.]+\s*}}/g) ?? []).map((v) => v.replace(/\s/g, '')).sort();

describe('UI locales', () => {
  test('every language registers the same namespaces', () => {
    SUPPORTED_LANGUAGES.forEach((lang) => {
      expect(Object.keys(resources[lang]).sort()).toEqual([...NAMESPACES].sort());
    });
  });

  describe.each(NAMESPACES)('%s namespace', (namespace) => {
    const source = flatten(resources[DEFAULT_LANGUAGE][namespace]);

    test.each(TRANSLATED_LANGUAGES)('%s has exactly the same keys as Italian', (lang) => {
      const translated = flatten(resources[lang][namespace]);
      expect(Object.keys(translated).sort()).toEqual(Object.keys(source).sort());
    });

    test.each(TRANSLATED_LANGUAGES)('%s keeps the same inline tags and variables', (lang) => {
      const translated = flatten(resources[lang][namespace]);
      Object.entries(source).forEach(([key, text]) => {
        if (typeof text !== 'string') return;
        expect({ key, tags: tagsOf(translated[key]) }).toEqual({ key, tags: tagsOf(text) });
        expect({ key, variables: variablesOf(translated[key]) }).toEqual({ key, variables: variablesOf(text) });
      });
    });

    test.each(SUPPORTED_LANGUAGES)('%s has only string values (empty only where Italian is empty)', (lang) => {
      const translated = flatten(resources[lang][namespace]);
      Object.entries(translated).forEach(([key, text]) => {
        expect({ key, type: typeof text }).toEqual({ key, type: 'string' });
        if (source[key] !== '') expect({ key, empty: text.trim() === '' }).toEqual({ key, empty: false });
      });
    });
  });
});
