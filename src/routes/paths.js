// Single source of truth for the page routes (Italian, unprefixed slugs).
// Plain JS so both src/App.jsx and scripts/generate-sitemap.mjs can import it.
// Slugs are NOT translated: /en and /es reuse them behind the language prefix.

export const ROUTE_PATHS = {
  home: "/",
  about: "/chi-siamo",
  memberDetail: "/chi-siamo/:memberName",
  navakaranaVinyasa: "/navakarana-vinyasa",
  anubhuti: "/anubhuti",
  retreatsAndWorkshops: "/retreat-e-workshop",
  eventDetail: "/:type/:slug",
  contact: "/contatti",
  press: "/press-e-media",
  trainings: "/formazioni-navakarana-vinyasa",
  privacyPolicy: "/privacy-policy",
  termsOfService: "/terms-of-service",
};

/** Routes without dynamic segments, in declaration order. */
export const STATIC_ROUTE_PATHS = Object.values(ROUTE_PATHS).filter((path) => !path.includes(":"));
