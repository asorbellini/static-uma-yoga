import {
  getAlternatePath,
  getLanguageFromPath,
  localizePath,
  stripLanguagePrefix,
} from '../languages.js';

describe('getLanguageFromPath', () => {
  test.each([
    ['/', 'it'],
    ['/chi-siamo', 'it'],
    ['/en', 'en'],
    ['/en/', 'en'],
    ['/es/retreat/some-slug', 'es'],
    ['/enrico', 'it'],
    ['/fr/chi-siamo', 'it'],
  ])('%s -> %s', (path, lang) => {
    expect(getLanguageFromPath(path)).toBe(lang);
  });
});

describe('stripLanguagePrefix', () => {
  test.each([
    ['/en', '/'],
    ['/en/chi-siamo', '/chi-siamo'],
    ['/es/anubhuti#proposte', '/anubhuti#proposte'],
    ['/en?x=1', '/?x=1'],
    ['/chi-siamo', '/chi-siamo'],
    ['/enrico', '/enrico'],
  ])('%s -> %s', (path, expected) => {
    expect(stripLanguagePrefix(path)).toBe(expected);
  });
});

describe('localizePath', () => {
  test('keeps Italian paths unprefixed', () => {
    expect(localizePath('/chi-siamo', 'it')).toBe('/chi-siamo');
    expect(localizePath('/', 'it')).toBe('/');
  });

  test('prefixes internal paths for en/es keeping search and hash', () => {
    expect(localizePath('/', 'en')).toBe('/en');
    expect(localizePath('/chi-siamo', 'es')).toBe('/es/chi-siamo');
    expect(localizePath('/anubhuti#proposte', 'en')).toBe('/en/anubhuti#proposte');
    expect(localizePath('/?ref=1', 'es')).toBe('/es?ref=1');
  });

  test('is idempotent', () => {
    expect(localizePath('/en/chi-siamo', 'en')).toBe('/en/chi-siamo');
  });

  test('leaves non-internal links untouched', () => {
    ['https://example.com', '//cdn.example.com/x', '#about', 'mailto:a@b.it', 'tel:123'].forEach((href) => {
      expect(localizePath(href, 'en')).toBe(href);
    });
  });
});

describe('getAlternatePath', () => {
  test('switches between languages', () => {
    expect(getAlternatePath('/en/chi-siamo#team', 'es')).toBe('/es/chi-siamo#team');
    expect(getAlternatePath('/es/contatti', 'it')).toBe('/contatti');
    expect(getAlternatePath('/', 'en')).toBe('/en');
    expect(getAlternatePath('/en', 'it')).toBe('/');
  });
});
