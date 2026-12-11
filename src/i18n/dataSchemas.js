// Translation contract for the content in src/data/.
// For every dataset: the stable key used by the overlays and the text fields
// that MUST be translated (checked by the tests and by `npm run events:check`).
// "optional" lists text fields an overlay MAY override (e.g. place names that
// only change in some languages). Every other field always comes from the
// Italian file. Plain JS so Node scripts can import it.

export const DATA_SCHEMAS = {
  retreats: {
    keyField: "slug",
    translatable: [
      "title",
      "subtitle",
      "smallDescription",
      "location.region",
      "location.country",
      "description[].text",
      "description[].text[]",
      "description[].items[]",
      "description[].items[].question",
      "description[].items[].answer",
      "quote[].text[]",
      "reviews[].comments",
    ],
    optional: ["location.place", "location.city"],
  },
  members: {
    keyField: "memberName",
    translatable: [
      "profession",
      "smallDescription",
      "training[]",
      "description[]",
      "classes[].title",
      "classes[].detail",
      "projects.podcast.description",
      "projects.podcast.image.alt",
      "projects.books[].type",
      "projects.books[].description[]",
      "projects.books[].image.alt",
    ],
    // Books published in other languages have a translated title and cover.
    optional: ["projects.books[].title", "projects.books[].image.url"],
  },
  lastreviews: {
    keyField: "id",
    translatable: ["comments", "experience"],
  },
  gallery: {
    keyField: "id",
    translatable: ["alt"],
  },
};

/**
 * Concrete paths (arrays of keys/indexes) of the non-empty string values in
 * `entry` that match the given patterns ("a.b[].c", "list[]", ...).
 */
export function collectTranslatablePaths(entry, patterns) {
  const paths = [];

  const walk = (value, segments, path) => {
    if (segments.length === 0) {
      if (typeof value === "string" && value.trim().length > 0) paths.push(path);
      return;
    }
    const [segment, ...rest] = segments;
    const isArraySegment = segment.endsWith("[]");
    const key = isArraySegment ? segment.slice(0, -2) : segment;
    if (value === null || typeof value !== "object" || !(key in value)) return;
    const child = value[key];
    if (isArraySegment) {
      if (Array.isArray(child)) child.forEach((item, index) => walk(item, rest, [...path, key, index]));
    } else {
      walk(child, rest, [...path, key]);
    }
  };

  for (const pattern of patterns) walk(entry, pattern.split("."), []);
  return paths;
}

/** Pattern of a concrete path: ["description", 3, "text", 0] -> "description[].text[]". */
export const toPattern = (path) =>
  path.reduce((pattern, key) => (typeof key === "number" ? `${pattern}[]` : pattern ? `${pattern}.${key}` : key), "");

export const getAtPath = (value, path) =>
  path.reduce((current, key) => (current === null || current === undefined ? undefined : current[key]), value);

/**
 * Translatable paths of `entry` that the overlay entry does not provide as a
 * non-empty string. Returns an array of dotted paths ("description.2.items.0").
 */
export function findMissingTranslations(entry, overlayEntry, patterns) {
  return collectTranslatablePaths(entry, patterns)
    .filter((path) => {
      const translated = getAtPath(overlayEntry, path);
      return typeof translated !== "string" || translated.trim().length === 0;
    })
    .map((path) => path.join("."));
}
