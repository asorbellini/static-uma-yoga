import gallery from "../data/gallery.json";
import enGalleryEntries from "../data/i18n/en/gallery.json";
import esGalleryEntries from "../data/i18n/es/gallery.json";
import { createLocalizedCollection } from "../i18n/localizeData.js";
import { DATA_SCHEMAS } from "../i18n/dataSchemas.js";
import { useCurrentLanguage } from "./useLanguage.js";

const { keyField } = DATA_SCHEMAS.gallery;

export const getGalleryEntries = createLocalizedCollection(gallery, { en: enGalleryEntries, es: esGalleryEntries }, (entry) => entry[keyField]);

/** Home gallery entries (id + alt) in the current language (Italian fallback for missing translations). */
export function useGalleryEntries() {
  return getGalleryEntries(useCurrentLanguage());
}
