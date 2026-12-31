// What an answer ("quote-of-the-day/1") becomes on screen. Pure functions, tested in model.test.js.

export const SCHEMA = 'quote-of-the-day/1';

/** The language of the screen from the player's locale ("pt_br" -> "pt"). */
export const lngOf = (locale) => String(locale || 'en').split(/[_-]/)[0].toLowerCase() || 'en';

const text = (value) => (typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : '');

/** The usable days of an answer, oldest first; the author is optional. */
export function readDays(result) {
  const list = result && Array.isArray(result.days) ? result.days : [];
  return list
    .filter((item) => item && text(item.date) && text(item.text))
    .map((item) => ({ date: item.date, text: text(item.text), author: text(item.author) }))
    .sort((a, b) => (a.date < b.date ? -1 : 1));
}

const two = (n) => (n < 10 ? `0${n}` : `${n}`);

/** The date on the screen's own clock, `YYYY-MM-DD`. */
export const dateOf = (now) => `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;

/** The quote of a date: that day's, else the latest one before it (a screen offline for long), else the first. */
export function pickDay(days, date) {
  if (days.length === 0) return null;
  const past = days.filter((day) => day.date <= date);
  return past.length ? past[past.length - 1] : days[0];
}

export const DEFAULT_DURATION_MS = 15000;

/** How long the time bar takes: the media's duration, 15 seconds when it is unknown. */
export function barMs(duration) {
  const ms = Math.round(Number(duration));
  return Number.isFinite(ms) && ms > 0 ? ms : DEFAULT_DURATION_MS;
}
