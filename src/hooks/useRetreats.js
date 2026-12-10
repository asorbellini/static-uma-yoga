import retreats from "../data/retreats.json";
import enRetreats from "../data/i18n/en/retreats.json";
import esRetreats from "../data/i18n/es/retreats.json";
import { createLocalizedCollection } from "../i18n/localizeData.js";
import { DATA_SCHEMAS } from "../i18n/dataSchemas.js";
import { useCurrentLanguage } from "./useLanguage.js";

const { keyField } = DATA_SCHEMAS.retreats;

export const getRetreats = createLocalizedCollection(retreats, { en: enRetreats, es: esRetreats }, (entry) => entry[keyField]);

/** Events (retreats and workshops) in the current language (Italian fallback for missing translations). */
export function useRetreats() {
  return getRetreats(useCurrentLanguage());
}
