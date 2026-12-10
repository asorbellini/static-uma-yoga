// UI translations, one JSON file per namespace and language in src/locales/<lang>/.
// Every language must define exactly the same keys (guarded by a Jest test).
import itCommon from "../locales/it/common.json";
import itHome from "../locales/it/home.json";
import itAbout from "../locales/it/about.json";
import itEvents from "../locales/it/events.json";
import itNavakarana from "../locales/it/navakarana.json";
import itAnubhuti from "../locales/it/anubhuti.json";
import itTrainings from "../locales/it/trainings.json";
import itContact from "../locales/it/contact.json";
import itPress from "../locales/it/press.json";
import itMembers from "../locales/it/members.json";
import itLegal from "../locales/it/legal.json";

import enCommon from "../locales/en/common.json";
import enHome from "../locales/en/home.json";
import enAbout from "../locales/en/about.json";
import enEvents from "../locales/en/events.json";
import enNavakarana from "../locales/en/navakarana.json";
import enAnubhuti from "../locales/en/anubhuti.json";
import enTrainings from "../locales/en/trainings.json";
import enContact from "../locales/en/contact.json";
import enPress from "../locales/en/press.json";
import enMembers from "../locales/en/members.json";
import enLegal from "../locales/en/legal.json";

import esCommon from "../locales/es/common.json";
import esHome from "../locales/es/home.json";
import esAbout from "../locales/es/about.json";
import esEvents from "../locales/es/events.json";
import esNavakarana from "../locales/es/navakarana.json";
import esAnubhuti from "../locales/es/anubhuti.json";
import esTrainings from "../locales/es/trainings.json";
import esContact from "../locales/es/contact.json";
import esPress from "../locales/es/press.json";
import esMembers from "../locales/es/members.json";
import esLegal from "../locales/es/legal.json";

export const resources = {
  it: {
    common: itCommon,
    home: itHome,
    about: itAbout,
    events: itEvents,
    navakarana: itNavakarana,
    anubhuti: itAnubhuti,
    trainings: itTrainings,
    contact: itContact,
    press: itPress,
    members: itMembers,
    legal: itLegal,
  },
  en: {
    common: enCommon,
    home: enHome,
    about: enAbout,
    events: enEvents,
    navakarana: enNavakarana,
    anubhuti: enAnubhuti,
    trainings: enTrainings,
    contact: enContact,
    press: enPress,
    members: enMembers,
    legal: enLegal,
  },
  es: {
    common: esCommon,
    home: esHome,
    about: esAbout,
    events: esEvents,
    navakarana: esNavakarana,
    anubhuti: esAnubhuti,
    trainings: esTrainings,
    contact: esContact,
    press: esPress,
    members: esMembers,
    legal: esLegal,
  },
};

export const NAMESPACES = Object.keys(resources.it);
