

/**
 * Long, human readable date (e.g. "1 luglio 2025", "July 1, 2025", "1 de julio de 2025").
 * @param {string} dateString ISO date (YYYY-MM-DD)
 * @param {string} locale BCP 47 locale: it-IT (default), en-US or es-ES
 */
export function getTextDate(dateString, locale = 'it-IT') {
  const date = new Date(dateString + 'T00:00:00+01:00');
  const options = { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Rome'};
  return date.toLocaleDateString(locale, options);
}

export function getSlug(title){
  const slug = title.split(" ").join("-")
  return slug
}