import { createLocalizedCollection, localizeEntries, mergeLocalized } from '../localizeData.js';
import { collectTranslatablePaths, findMissingTranslations, toPattern } from '../dataSchemas.js';

describe('mergeLocalized', () => {
  test('replaces strings with non-empty overlay strings', () => {
    expect(mergeLocalized('ciao', 'hello')).toBe('hello');
    expect(mergeLocalized('ciao', '')).toBe('ciao');
    expect(mergeLocalized('ciao', '   ')).toBe('ciao');
    expect(mergeLocalized('ciao', undefined)).toBe('ciao');
    expect(mergeLocalized('ciao', null)).toBe('ciao');
  });

  test('never overrides non-text values', () => {
    expect(mergeLocalized(5, 1)).toBe(5);
    expect(mergeLocalized(true, false)).toBe(true);
    expect(mergeLocalized('ciao', 42)).toBe('ciao');
  });

  test('deep-merges objects keeping the base shape', () => {
    const base = { slug: 'x', title: 'Titolo', location: { city: 'Roma', country: 'Italia' }, soldout: false };
    const overlay = { title: 'Title', location: { country: 'Italy' }, soldout: true, extra: 'ignored' };
    expect(mergeLocalized(base, overlay)).toEqual({
      slug: 'x',
      title: 'Title',
      location: { city: 'Roma', country: 'Italy' },
      soldout: false,
    });
  });

  test('merges arrays by index and falls back to the base for missing items', () => {
    const base = [{ type: 'p', text: ['uno', 'due'] }, { type: 'br' }, { type: 'subtitle', text: 'tre' }];
    const overlay = [{ text: ['one'] }, {}];
    expect(mergeLocalized(base, overlay)).toEqual([
      { type: 'p', text: ['one', 'due'] },
      { type: 'br' },
      { type: 'subtitle', text: 'tre' },
    ]);
  });

  test('ignores overlays whose type does not match the base', () => {
    expect(mergeLocalized(['a'], 'b')).toEqual(['a']);
    expect(mergeLocalized({ a: 'x' }, ['y'])).toEqual({ a: 'x' });
  });

  test('does not mutate its inputs', () => {
    const base = { title: 'Titolo', list: ['a'] };
    const overlay = { title: 'Title', list: ['b'] };
    mergeLocalized(base, overlay);
    expect(base).toEqual({ title: 'Titolo', list: ['a'] });
  });
});

describe('localizeEntries / createLocalizedCollection', () => {
  const entries = [
    { slug: 'a', title: 'Primo', cost: '€10' },
    { slug: 'b', title: 'Secondo', cost: '€20' },
  ];
  const overlays = { en: { a: { title: 'First' } } };
  const getKey = (entry) => entry.slug;

  test('falls back to Italian for entries without an overlay', () => {
    expect(localizeEntries(entries, overlays.en, getKey)).toEqual([
      { slug: 'a', title: 'First', cost: '€10' },
      { slug: 'b', title: 'Secondo', cost: '€20' },
    ]);
  });

  test('returns the Italian entries for the default or an unknown language', () => {
    const getEntries = createLocalizedCollection(entries, overlays, getKey);
    expect(getEntries('it')).toBe(entries);
    expect(getEntries('fr')).toBe(entries);
    expect(getEntries()).toBe(entries);
  });

  test('caches the localized list per language', () => {
    const getEntries = createLocalizedCollection(entries, overlays, getKey);
    const first = getEntries('en');
    expect(first[0].title).toBe('First');
    expect(getEntries('en')).toBe(first);
  });
});

describe('collectTranslatablePaths / findMissingTranslations', () => {
  const entry = {
    title: 'Titolo',
    empty: '',
    description: [
      { type: 'subtitle', text: 'Sottotitolo' },
      { type: 'p', text: ['uno', 'due'] },
      { type: 'br' },
      { type: 'ol', items: [{ question: 'D?', answer: 'R.' }] },
    ],
  };
  const patterns = ['title', 'empty', 'description[].text', 'description[].text[]', 'description[].items[].question', 'description[].items[].answer'];

  test('collects only non-empty strings matching the patterns', () => {
    expect(collectTranslatablePaths(entry, patterns).map((p) => p.join('.'))).toEqual([
      'title',
      'description.0.text',
      'description.1.text.0',
      'description.1.text.1',
      'description.3.items.0.question',
      'description.3.items.0.answer',
    ]);
  });

  test('reports the paths missing from an overlay', () => {
    const overlay = {
      title: 'Title',
      description: [{ text: 'Subtitle' }, { text: ['one'] }, {}, { items: [{ question: 'Q?', answer: ' ' }] }],
    };
    expect(findMissingTranslations(entry, overlay, patterns)).toEqual([
      'description.1.text.1',
      'description.3.items.0.answer',
    ]);
    expect(findMissingTranslations(entry, undefined, patterns)).toHaveLength(6);
  });
});

describe('toPattern', () => {
  test.each([
    [['title'], 'title'],
    [['description', 3, 'items', 0, 'question'], 'description[].items[].question'],
    [['training', 2], 'training[]'],
    [['location', 'city'], 'location.city'],
  ])('%j -> %s', (path, pattern) => {
    expect(toPattern(path)).toBe(pattern);
  });
});
