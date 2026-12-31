// The English words (the i18n keys) and how each language writes a date.
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const lower = (lng, name) => (lng === 'de' || lng === 'en' ? name : name.toLowerCase());

/** "December 30", "30 de dezembro", "30. Dezember". `month` is the translated name. */
export function longDate(lng, day, month) {
  if (lng === 'en') return `${month} ${day}`;
  if (lng === 'de') return `${day}. ${month}`;
  if (lng === 'pt' || lng === 'es') return `${day} de ${lower(lng, month)}`;
  return `${day} ${lower(lng, month)}`;
}
