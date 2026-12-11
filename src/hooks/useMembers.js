import members from "../data/members.json";
import enMembers from "../data/i18n/en/members.json";
import esMembers from "../data/i18n/es/members.json";
import { createLocalizedCollection } from "../i18n/localizeData.js";
import { DATA_SCHEMAS } from "../i18n/dataSchemas.js";
import { useCurrentLanguage } from "./useLanguage.js";

const { keyField } = DATA_SCHEMAS.members;

export const getMembers = createLocalizedCollection(members, { en: enMembers, es: esMembers }, (entry) => entry[keyField]);

/** Team members in the current language (Italian fallback for missing translations). */
export function useMembers() {
  return getMembers(useCurrentLanguage());
}
