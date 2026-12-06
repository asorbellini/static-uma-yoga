#!/usr/bin/env node
/**
 * Generates public/sitemap.xml from:
 *  - the static routes declared in src/App.jsx (dynamic, catch-all and excluded routes are skipped)
 *  - member pages /chi-siamo/:memberName from src/data/members.json
 *  - event pages /:type/:slug from src/data/retreats.json
 * The site origin is taken from seo.config.js (canonical.baseUrl).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP_FILE = path.join(ROOT, 'src', 'App.jsx');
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
  const source = readFileSync(APP_FILE, 'utf8');
  const routes = [...source.matchAll(/<Route\s+[^>]*path="([^"]+)"/g)].map((m) => m[1]);
  return routes.filter((route) => !route.includes(':') && !route.includes('*') && !EXCLUDED_ROUTES.has(route));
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

const seen = new Set();
const urls = entries
  .filter(({ route }) => (seen.has(route) ? false : seen.add(route)))
  .map(({ route, priority }) => {
    const loc = route === '/' ? `${ORIGIN}/` : `${ORIGIN}${route}`;
    return `<url>\n<loc>${escapeXml(loc)}</loc>\n<changefreq>${CHANGEFREQ}</changefreq>\n<priority>${priority}</priority>\n</url>`;
  });

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;

writeFileSync(OUTPUT_FILE, xml);
console.log(`sitemap.xml generated with ${urls.length} URLs`);
