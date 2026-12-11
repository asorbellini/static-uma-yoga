#!/usr/bin/env node
/**
 * Generates public/sitemap.xml from:
 *  - the static routes declared in src/routes/paths.js (dynamic and excluded routes are skipped)
 *  - member pages /chi-siamo/:memberName from src/data/members.json
 *  - event pages /:type/:slug from src/data/retreats.json
 * Every page is emitted once per language (it unprefixed, /en, /es) with
 * xhtml:link hreflang alternates (x-default = Italian).
 * The site origin is taken from seo.config.js (canonical.baseUrl).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { STATIC_ROUTE_PATHS } from '../src/routes/paths.js';
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES, localizePath } from '../src/i18n/languages.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MEMBERS_FILE = path.join(ROOT, 'src', 'data', 'members.json');
const EVENTS_FILE = path.join(ROOT, 'src', 'data', 'retreats.json');
const OUTPUT_FILE = path.join(ROOT, 'public', 'sitemap.xml');

// Legal pages are intentionally kept out of the sitemap.
const EXCLUDED_ROUTES = new Set(['/privacy-policy', '/terms-of-service']);

const PRIORITY_BY_ROUTE = {
  '/': '1.0',
  '/chi-siamo': '0.8',
  '/retreat-e-workshop': '0.8',
};
const DEFAULT_STATIC_PRIORITY = '0.7';
const DETAIL_PRIORITY = '0.6';
const CHANGEFREQ = 'weekly';

const { default: seoConfig } = await import(pathToFileURL(path.join(ROOT, 'seo.config.js')).href);
const ORIGIN = seoConfig.canonical.baseUrl.replace(/\/+$/, '');

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));

const escapeXml = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

function staticRoutes() {
  return STATIC_ROUTE_PATHS.filter((route) => !EXCLUDED_ROUTES.has(route));
}

function memberRoutes() {
  return readJson(MEMBERS_FILE)
    .filter((member) => member.memberName)
    .map((member) => `/chi-siamo/${member.memberName}`);
}

function eventRoutes() {
  return readJson(EVENTS_FILE)
    .filter((event) => event.type && event.slug)
    .map((event) => `/${event.type}/${event.slug}`);
}

const entries = [
  ...staticRoutes().map((route) => ({ route, priority: PRIORITY_BY_ROUTE[route] ?? DEFAULT_STATIC_PRIORITY })),
  ...memberRoutes().map((route) => ({ route, priority: DETAIL_PRIORITY })),
  ...eventRoutes().map((route) => ({ route, priority: DETAIL_PRIORITY })),
];

const toUrl = (route) => (route === '/' ? `${ORIGIN}/` : `${ORIGIN}${route}`);

const alternateLinks = (route) =>
  [...SUPPORTED_LANGUAGES.map((lang) => [lang, lang]), ['x-default', DEFAULT_LANGUAGE]]
    .map(
      ([hreflang, lang]) =>
        `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeXml(toUrl(localizePath(route, lang)))}"/>`
    )
    .join('\n');

const seen = new Set();
const urls = entries
  .filter(({ route }) => (seen.has(route) ? false : seen.add(route)))
  .flatMap(({ route, priority }) => {
    const alternates = alternateLinks(route);
    return SUPPORTED_LANGUAGES.map(
      (lang) =>
        `<url>\n<loc>${escapeXml(toUrl(localizePath(route, lang)))}</loc>\n${alternates}\n<changefreq>${CHANGEFREQ}</changefreq>\n<priority>${priority}</priority>\n</url>`
    );
  });

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;

writeFileSync(OUTPUT_FILE, xml);
console.log(`sitemap.xml generated with ${urls.length} URLs`);
