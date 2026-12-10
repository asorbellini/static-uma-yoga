import { renderHook } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { useRetreats } from '../useRetreats.js';
import { useMembers } from '../useMembers.js';
import { useReviews } from '../useReviews.js';
import { useGalleryEntries } from '../useGalleryEntries.js';
import retreats from '../../data/retreats.json';
import members from '../../data/members.json';
import lastreviews from '../../data/lastreviews.json';
import gallery from '../../data/gallery.json';

const renderAt = (hook, path) =>
  renderHook(hook, {
    wrapper: ({ children }) => <MemoryRouter initialEntries={[path]}>{children}</MemoryRouter>,
  }).result.current;

describe('localized data hooks', () => {
  test.each([
    ['useRetreats', useRetreats, retreats],
    ['useMembers', useMembers, members],
    ['useReviews', useReviews, lastreviews],
    ['useGalleryEntries', useGalleryEntries, gallery],
  ])('%s returns the Italian source on unprefixed paths', (_, hook, source) => {
    expect(renderAt(hook, '/')).toBe(source);
  });

  test('useRetreats translates text and keeps slugs, dates and prices', () => {
    const it = retreats.find((event) => event.slug === 'tapas-ritiro-intensivo');
    const en = renderAt(useRetreats, '/en/retreat-e-workshop').find((event) => event.slug === it.slug);
    const es = renderAt(useRetreats, '/es/retreat-e-workshop').find((event) => event.slug === it.slug);

    expect(en.subtitle).not.toBe(it.subtitle);
    expect(es.subtitle).not.toBe(it.subtitle);
    expect(es.location.country).toBe('Italia');
    expect(en.location.country).toBe('Italy');
    for (const event of [en, es]) {
      expect(event).toMatchObject({ slug: it.slug, type: it.type, dateStart: it.dateStart, cost: it.cost, image: it.image });
    }
  });

  test('useReviews keeps author, rating and date', () => {
    const [first] = renderAt(useReviews, '/es');
    expect(first).toMatchObject({ id: lastreviews[0].id, author: lastreviews[0].author, rating: lastreviews[0].rating, date: lastreviews[0].date });
    expect(first.comments).not.toBe(lastreviews[0].comments);
  });
});
