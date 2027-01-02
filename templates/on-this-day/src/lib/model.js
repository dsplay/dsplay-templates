// What an answer ("on-this-day/1") becomes on screen. Pure functions, tested in model.test.js.

export const SCHEMA = 'on-this-day/1';

/** The language of the screen from the player's locale ("pt_br" -> "pt"). */
export const lngOf = (locale) => String(locale || 'en').split(/[_-]/)[0].toLowerCase() || 'en';

const text = (value) => (typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : '');

const usable = (facts) => (Array.isArray(facts) ? facts : [])
  .filter((fact) => fact && Number.isFinite(fact.year) && text(fact.text))
  .slice(0, 3)
  .map((fact) => ({ year: fact.year, text: text(fact.text) }));

/** The usable days of an answer, oldest first: a day needs a date and at least one fact. */
export function readDays(result) {
  const list = result && Array.isArray(result.days) ? result.days : [];
  return list
    .filter((item) => item && text(item.date))
    .map((item) => ({ date: item.date, facts: usable(item.facts) }))
    .filter((item) => item.facts.length)
    .sort((a, b) => (a.date < b.date ? -1 : 1));
}

const two = (n) => (n < 10 ? `0${n}` : `${n}`);

/** The date on the screen's own clock, `YYYY-MM-DD`. */
export const dateOf = (now) => `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;

/**
 * The facts of the screen's date only: another day's facts would be false under today's date. The CMS preview draws the template's own sample, marked as one and
 * written for a fixed date, so a sample shows its first day (under that day's own date).
 */
export const pickDay = (days, date, sample) => days.find((day) => day.date === date) || (sample === true && days[0]) || null;

const MONTHS = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  pt: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  it: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'],
};

const FORMATS = {
  en: (d, month) => `${month} ${d}`,
  pt: (d, month) => `${d === 1 ? '1º' : d} de ${month}`,
  es: (d, month) => `${d} de ${month}`,
  fr: (d, month) => `${d === 1 ? '1er' : d} ${month}`,
  de: (d, month) => `${d}. ${month}`,
  it: (d, month) => `${d === 1 ? '1º' : d} ${month}`,
};

/** "2027-01-01" as the screen's language says a day of the year. Written here: old WebViews have no reliable Intl. */
export function dayLabel(date, lng) {
  const language = MONTHS[lng] ? lng : 'en';
  const [, month, day] = date.split('-').map(Number);
  return FORMATS[language](day, MONTHS[language][month - 1]);
}

export const DEFAULT_DURATION_MS = 20000;

/** How long the time bar takes: the media's duration, 20 seconds when it is unknown. */
export function barMs(duration) {
  const ms = Math.round(Number(duration));
  return Number.isFinite(ms) && ms > 0 ? ms : DEFAULT_DURATION_MS;
}
