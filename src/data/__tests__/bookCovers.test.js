import fs from 'node:fs';
import path from 'node:path';
import members from '../members.json';
import enMembers from '../i18n/en/members.json';
import esMembers from '../i18n/es/members.json';
import { mergeLocalized } from '../../i18n/localizeData.js';

const publicFile = (url) => path.join(process.cwd(), 'public', url);
const booksOf = (overlay) =>
  members.flatMap((member) => mergeLocalized(member, overlay?.[member.memberName]).projects?.books ?? []);

describe('book covers', () => {
  test.each([
    ['it', null],
    ['en', enMembers],
    ['es', esMembers],
  ])('every %s book cover exists in public/', (_, overlay) => {
    const missing = booksOf(overlay)
      .map((book) => book.image?.url)
      .filter((url) => !url || !fs.existsSync(publicFile(url)));
    expect(missing).toEqual([]);
  });

  test('English and Spanish books use their own translated covers', () => {
    const urls = (overlay) => booksOf(overlay).map((book) => book.image.url);
    expect(urls(enMembers)).toEqual([
      '/images/Tiziano/AnubhutiCoverEN.webp',
      '/images/Tiziano/ISemiDelNullaCoverEN.webp',
    ]);
    expect(urls(esMembers)).toEqual([
      '/images/Tiziano/AnubhutiCoverES.webp',
      '/images/Tiziano/ISemiDelNullaCoverES.webp',
    ]);
  });
});
