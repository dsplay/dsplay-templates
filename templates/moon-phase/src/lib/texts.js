// The English words of each phase (the i18n keys). `short` names a principal phase in the list of the next ones.
export const TEXTS = {
  new: { name: 'New moon', short: 'New' },
  waxingCrescent: { name: 'Waxing crescent' },
  firstQuarter: { name: 'First quarter', short: 'First' },
  waxingGibbous: { name: 'Waxing gibbous' },
  full: { name: 'Full moon', short: 'Full' },
  waningGibbous: { name: 'Waning gibbous' },
  lastQuarter: { name: 'Last quarter', short: 'Last' },
  waningCrescent: { name: 'Waning crescent' },
};

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const lower = (lng, name) => (lng === 'de' || lng === 'en' ? name : name.toLowerCase());

/** "December 30", "30 de dezembro", "30. Dezember". `month` is the translated name. */
export function longDate(lng, day, month) {
  if (lng === 'en') return `${month} ${day}`;
  if (lng === 'de') return `${day}. ${month}`;
  if (lng === 'pt' || lng === 'es') return `${day} de ${lower(lng, month)}`;
  return `${day} ${lower(lng, month)}`;
}

/** "Jan 7", "7 jan". */
export function shortDate(lng, day, month) {
  const cut = month.slice(0, lng === 'fr' ? 4 : 3);
  if (lng === 'en') return `${cut} ${day}`;
  if (lng === 'de') return `${day}. ${cut}`;
  return `${day} ${cut.toLowerCase()}`;
}
