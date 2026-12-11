import lastreviews from "../data/lastreviews.json";
import enReviews from "../data/i18n/en/lastreviews.json";
import esReviews from "../data/i18n/es/lastreviews.json";
import { createLocalizedCollection } from "../i18n/localizeData.js";
import { DATA_SCHEMAS } from "../i18n/dataSchemas.js";
import { useCurrentLanguage } from "./useLanguage.js";

const { keyField } = DATA_SCHEMAS.lastreviews;

export const getReviews = createLocalizedCollection(lastreviews, { en: enReviews, es: esReviews }, (entry) => entry[keyField]);

/** Testimonials from src/data/lastreviews.json in the current language (Italian fallback for missing translations). */
export function useReviews() {
  return getReviews(useCurrentLanguage());
}
