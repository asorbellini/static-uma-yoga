#!/usr/bin/env node
/**
 * Validates src/data/retreats.json so every event has all the fields the
 * pages (RetreateWorkshop.jsx, ReWDetail.jsx) rely on.
 * Exits 1 and prints errors grouped by event when something is wrong.
 * Also warns (without failing) about events missing their English/Spanish
 * translations in src/data/i18n/<lang>/retreats.json.
 */
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { DATA_SCHEMAS, findMissingTranslations } from '../src/i18n/dataSchemas.js';
import { PREFIXED_LANGUAGES } from '../src/i18n/languages.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA_FILE = path.join(ROOT, 'src', 'data', 'retreats.json');
const PUBLIC_DIR = path.join(ROOT, 'public');
const translationFile = (lang) => path.join(ROOT, 'src', 'data', 'i18n', lang, 'retreats.json');

const EVENT_TYPES = ['retreat', 'workshop'];

// field -> { kind, required } ; required means present AND non-empty
const FIELDS = {
  id: { kind: 'number', required: true },
  type: { kind: 'string', required: true },
  slug: { kind: 'string', required: true },
  title: { kind: 'string', required: true },
  dateStart: { kind: 'string', required: true },
  timeStart: { kind: 'string', required: true },
  dateEnd: { kind: 'string', required: true },
  timeEnd: { kind: 'string', required: true },
  location: { kind: 'object', required: true },
  cost: { kind: 'string', required: false },
  image: { kind: 'string', required: true },
  subtitle: { kind: 'string', required: true },
  smallDescription: { kind: 'string', required: true },
  description: { kind: 'array', required: true },
  quote: { kind: 'array', required: false },
  hosts: { kind: 'array', required: true },
  soldout: { kind: 'boolean', required: true },
  imagesGallery: { kind: 'array', required: false },
  reviews: { kind: 'array', required: false },
};

const LOCATION_FIELDS = {
  place: true,
  city: true,
  region: false,
  country: true,
  url: false,
  maps: false,
};

const isString = (v) => typeof v === 'string';
const isNonEmptyString = (v) => isString(v) && v.trim().length > 0;
const isStringArray = (v) => Array.isArray(v) && v.every(isString);

// Each validator returns a list of problems for one description block.
const BLOCK_VALIDATORS = {
  p: (b) => (isStringArray(b.text) && b.text.length > 0 ? [] : ['"text" must be a non-empty array of strings']),
  subtitle: (b) => (isNonEmptyString(b.text) ? [] : ['"text" must be a non-empty string']),
  br: () => [],
  ul: (b) => (isStringArray(b.items) && b.items.length > 0 ? [] : ['"items" must be a non-empty array of strings']),
  ol: (b) => {
    if (!Array.isArray(b.items) || b.items.length === 0) return ['"items" must be a non-empty array'];
    return b.items.flatMap((item, i) => {
      const errs = [];
      if (!item || typeof item !== 'object' || !isNonEmptyString(item.question)) {
        errs.push(`items[${i}].question must be a non-empty string`);
      }
      if (item && item.answer !== undefined && !isString(item.answer)) {
        errs.push(`items[${i}].answer must be a string when present`);
      }
      return errs;
    });
  },
};

function typeOf(v) {
  if (Array.isArray(v)) return 'array';
  if (v === null) return 'null';
  return typeof v;
}

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

function isValidTime(value) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

function validateEvent(event) {
  const errors = [];

  for (const [field, { kind, required }] of Object.entries(FIELDS)) {
    if (!(field in event)) {
      errors.push(`missing field "${field}"`);
      continue;
    }
    const value = event[field];
    if (typeOf(value) !== kind) {
      errors.push(`"${field}" must be ${kind}, got ${typeOf(value)}`);
      continue;
    }
    if (required && (kind === 'string' || kind === 'array') && value.length === 0) {
      errors.push(`"${field}" must not be empty`);
    }
    if (required && kind === 'string' && value.trim().length === 0 && value.length > 0) {
      errors.push(`"${field}" must not be blank`);
    }
  }

  if (isString(event.type) && event.type && !EVENT_TYPES.includes(event.type)) {
    errors.push(`"type" must be one of ${EVENT_TYPES.join('|')}, got "${event.type}"`);
  }

  if (typeOf(event.location) === 'object') {
    for (const [key, required] of Object.entries(LOCATION_FIELDS)) {
      const value = event.location[key];
      if (!(key in event.location)) errors.push(`missing field "location.${key}"`);
      else if (!isString(value)) errors.push(`"location.${key}" must be string, got ${typeOf(value)}`);
      else if (required && value.trim().length === 0) errors.push(`"location.${key}" must not be empty`);
    }
  }

  const datesOk = ['dateStart', 'dateEnd'].every((f) => {
    if (isNonEmptyString(event[f]) && !isValidDate(event[f])) {
      errors.push(`"${f}" must be a valid YYYY-MM-DD date, got "${event[f]}"`);
      return false;
    }
    return isNonEmptyString(event[f]);
  });
  if (datesOk && event.dateEnd < event.dateStart) {
    errors.push(`"dateEnd" (${event.dateEnd}) is before "dateStart" (${event.dateStart})`);
  }

  for (const f of ['timeStart', 'timeEnd']) {
    if (isNonEmptyString(event[f]) && !isValidTime(event[f])) {
      errors.push(`"${f}" must be HH:MM, got "${event[f]}"`);
    }
  }

  if (Array.isArray(event.hosts) && !event.hosts.every(isNonEmptyString)) {
    errors.push('"hosts" must contain only non-empty strings');
  }

  if (isNonEmptyString(event.image)) {
    const imagePath = path.join(PUBLIC_DIR, event.image.replace(/^\/+/, ''));
    if (!existsSync(imagePath)) errors.push(`image not found: public${event.image}`);
  }

  if (Array.isArray(event.description)) {
    event.description.forEach((block, i) => {
      if (!block || typeof block !== 'object') {
        errors.push(`description[${i}] must be an object`);
        return;
      }
      const validate = BLOCK_VALIDATORS[block.type];
      if (!validate) {
        errors.push(`description[${i}] has unknown type "${block.type}" (known: ${Object.keys(BLOCK_VALIDATORS).join(', ')})`);
        return;
      }
      for (const problem of validate(block)) errors.push(`description[${i}] (${block.type}): ${problem}`);
    });
  }

  return errors;
}

// Warnings only: missing translations fall back to Italian at runtime.
function warnMissingTranslations(events) {
  const { keyField, translatable } = DATA_SCHEMAS.retreats;
  for (const lang of PREFIXED_LANGUAGES) {
    const file = translationFile(lang);
    let overlay = {};
    if (existsSync(file)) {
      try {
        overlay = JSON.parse(readFileSync(file, 'utf8'));
      } catch (err) {
        console.warn(`events:check warning: cannot read ${path.relative(ROOT, file)}: ${err.message}`);
        continue;
      }
    }
    const missing = events
      .filter((event) => event && typeof event === 'object' && isNonEmptyString(event[keyField]))
      .map((event) => [event[keyField], findMissingTranslations(event, overlay[event[keyField]], translatable)])
      .filter(([, paths]) => paths.length > 0);
    if (missing.length === 0) continue;
    console.warn(`events:check warning: ${missing.length} event(s) not fully translated to "${lang}" (Italian is shown instead):`);
    for (const [slug, paths] of missing) {
      console.warn(`  ${slug}: ${paths.length > 5 ? `${paths.slice(0, 5).join(', ')} … (+${paths.length - 5})` : paths.join(', ')}`);
    }
  }
}

function main() {
  let events;
  try {
    events = JSON.parse(readFileSync(DATA_FILE, 'utf8'));
  } catch (err) {
    console.error(`events:check failed to read ${path.relative(ROOT, DATA_FILE)}: ${err.message}`);
    process.exit(1);
  }
  if (!Array.isArray(events)) {
    console.error('events:check: retreats.json must contain an array of events');
    process.exit(1);
  }

  const report = new Map();
  const addErrors = (key, errs) => {
    if (errs.length === 0) return;
    report.set(key, [...(report.get(key) ?? []), ...errs]);
  };

  const slugCounts = new Map();
  events.forEach((event, index) => {
    const key = isNonEmptyString(event?.slug) ? event.slug : `<event #${index} without slug>`;
    if (!event || typeof event !== 'object' || Array.isArray(event)) {
      addErrors(key, ['event must be an object']);
      return;
    }
    addErrors(key, validateEvent(event));
    if (isNonEmptyString(event.slug)) slugCounts.set(event.slug, (slugCounts.get(event.slug) ?? 0) + 1);
  });

  for (const [slug, count] of slugCounts) {
    if (count > 1) addErrors(slug, [`slug is used by ${count} events (must be unique)`]);
  }

  if (report.size > 0) {
    const total = [...report.values()].reduce((n, errs) => n + errs.length, 0);
    console.error(`events:check found ${total} error(s) in ${report.size} event(s):\n`);
    for (const [slug, errs] of report) {
      console.error(`  ${slug}`);
      for (const e of errs) console.error(`    - ${e}`);
    }
    process.exit(1);
  }

  warnMissingTranslations(events);
  console.log(`events:check OK: ${events.length} events valid.`);
}

main();
