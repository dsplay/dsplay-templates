const DAY = 86400000;

const dayNumber = (year, month, day) => Date.UTC(year, month, day) / DAY;
// one decimal, rounded down: whole numbers would leave the year at 0% until January 4th
const clamp = (value) => Math.min(100, Math.max(0, Math.floor(value * 10) / 10));

export const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** The ISO week of a day: weeks start on Monday, and the first one holds the year's first Thursday. */
function isoWeek(year, month, day) {
  const date = dayNumber(year, month, day);
  const weekday = (new Date(date * DAY).getUTCDay() + 6) % 7;
  const thursday = date - weekday + 3;
  const isoYear = new Date(thursday * DAY).getUTCFullYear();
  return Math.floor((thursday - dayNumber(isoYear, 0, 1)) / 7) + 1;
}

/**
 * Where `instant` stands in its year, month, quarter and week, by the screen's own calendar. Days are counted as calendar days, so a daylight saving
 * change does not move anything, and a percentage only reaches 100 when the period is over.
 */
export function progressAt(instant) {
  const date = new Date(instant);
  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();
  const today = dayNumber(year, month, day);
  const passed = (date.getHours() * 60 + date.getMinutes()) / 1440;
  const between = (from, to) => clamp(((today - from + passed) / (to - from)) * 100);

  const yearStart = dayNumber(year, 0, 1);
  const total = dayNumber(year + 1, 0, 1) - yearStart;
  const doy = today - yearStart + 1;
  const quarter = Math.floor(month / 3);
  const monday = today - ((date.getDay() + 6) % 7);
  return {
    year,
    day: doy,
    total,
    left: total - doy,
    percent: between(yearStart, yearStart + total),
    month: { index: month, percent: between(dayNumber(year, month, 1), dayNumber(year, month + 1, 1)) },
    quarter: { number: quarter + 1, percent: between(dayNumber(year, quarter * 3, 1), dayNumber(year, quarter * 3 + 3, 1)) },
    week: { number: isoWeek(year, month, day), percent: between(monday, monday + 7) },
  };
}

/** The number as the screen's language writes it: English with a point, the others with a comma. */
export const percentText = (value, lng) => {
  const text = `${value.toFixed(1)}%`;
  return lng === 'en' ? text : text.replace('.', ',');
};

/** A switch of the media: on unless it says no, however the player writes it. */
export const isOn = (value) => !(value === false || value === 'false' || value === 0 || value === '0');

export function clockOffset(timestamp, now = Date.now()) {
  const reported = Number(timestamp);
  return Number.isFinite(reported) && reported > 0 ? reported - now : 0;
}

export const lngOf = (locale) => String(locale || 'en').slice(0, 2).toLowerCase();

export const barMs = (duration) => (Number(duration) > 0 ? Number(duration) : 15000);
