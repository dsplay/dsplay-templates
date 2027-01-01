// What an answer ("artwork-of-the-day/1") becomes on screen. Pure functions, tested in model.test.js.

export const SCHEMA = 'artwork-of-the-day/1';

/** The language of the screen from the player's locale ("pt_br" -> "pt"). */
export const lngOf = (locale) => String(locale || 'en').split(/[_-]/)[0].toLowerCase() || 'en';

const text = (value) => (typeof value === 'string' || typeof value === 'number' ? String(value).trim().replace(/\s+/g, ' ') : '');

const FIELDS = ['title', 'artist', 'year', 'medium'];

/** The usable days of an answer, oldest first: a day needs a date, an image and a title. */
export function readDays(result) {
  const list = result && Array.isArray(result.days) ? result.days : [];
  return list
    .filter((item) => item && text(item.date) && text(item.title) && typeof item.image === 'string' && item.image)
    .map((item) => FIELDS.reduce((day, field) => ({ ...day, [field]: text(item[field]) }), { date: item.date, image: item.image }))
    .sort((a, b) => (a.date < b.date ? -1 : 1));
}

const two = (n) => (n < 10 ? `0${n}` : `${n}`);

/** The date on the screen's own clock, `YYYY-MM-DD`. */
export const dateOf = (now) => `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;

/** The day of the screen's date; a screen offline for longer keeps the newest one it has (an image is never wrong for the day, as a fact would be). */
export function pickDay(days, date) {
  const past = days.filter((day) => day.date <= date);
  return past[past.length - 1] || days[0] || null;
}

export const DEFAULT_DURATION_MS = 20000;

/** How long the time bar takes: the media's duration, 20 seconds when it is unknown. */
export function barMs(duration) {
  const ms = Math.round(Number(duration));
  return Number.isFinite(ms) && ms > 0 ? ms : DEFAULT_DURATION_MS;
}
