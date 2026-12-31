// What an answer ("dsplay.sunrise-sunset/1") becomes on screen. Pure functions, tested in model.test.js.

/** The language of the screen from the player's locale ("pt_br" -> "pt"). */
export const lngOf = (locale) => String(locale || 'en').split(/[_-]/)[0].toLowerCase() || 'en';

const readDay = (day) => {
  const match = /^\d{4}-(\d{2})-(\d{2})$/.exec(day && typeof day.date === 'string' ? day.date : '');
  const month = match ? Number(match[1]) : 0;
  if (month < 1 || month > 12 || !Number.isFinite(day.until)) return null;
  const polar = day.polar === 'day' || day.polar === 'night' ? day.polar : null;
  if (!polar && !(Number.isFinite(day.riseAt) && Number.isFinite(day.setAt) && day.setAt > day.riseAt && day.rise && day.set)) return null;
  return {
    month,
    day: Number(match[2]),
    until: day.until,
    polar,
    riseAt: day.riseAt,
    setAt: day.setAt,
    rise: polar ? null : String(day.rise),
    set: polar ? null : String(day.set),
    minutes: Math.round(Number(day.minutes) || 0),
  };
};

/** The place and its days; null when the answer has no readable day. */
export function readSun(result) {
  const days = (result && Array.isArray(result.days) ? result.days : []).map(readDay).filter(Boolean);
  if (!days.length) return null;
  const place = typeof result.place === 'string' ? result.place : '';
  return { place, google: !!place && result.placeSource === 'google', days };
}

/**
 * What the screen shows at `now`: the day it is at the place (a screen offline for longer than the answer covers stays on the last one), where the
 * sun is on its arc, and the sunrise still to come.
 */
export function momentAt(days, now) {
  let index = days.findIndex((day) => now < day.until);
  if (index < 0) index = days.length - 1;
  const today = days[index];
  if (today.polar) {
    return {
      today, phase: today.polar === 'day' ? 'polarDay' : 'polarNight', progress: 0.5, rise: null,
    };
  }
  if (now >= today.setAt) {
    const tomorrow = days[index + 1];
    return {
      today, phase: 'after', progress: 1, rise: (tomorrow && tomorrow.rise) || today.rise,
    };
  }
  const progress = now <= today.riseAt ? 0 : (now - today.riseAt) / (today.setAt - today.riseAt);
  return {
    today, phase: now < today.riseAt ? 'before' : 'up', progress, rise: today.rise,
  };
}

const DAY_MINUTES = 1440;
const two = (n) => (n < 10 ? `0${n}` : `${n}`);

/**
 * The time at the place (HH:MM), so it agrees with the sunrise and sunset written beside it, whatever zone the player is set to. The difference to
 * UTC is read from a sunrise, which the answer gives both as an instant and on the place's clock; with no sunrise (polar days), the player's clock.
 */
export function clockAt(days, today, now) {
  const dated = today.polar ? days.find((day) => !day.polar) : today;
  let offset = -new Date(now).getTimezoneOffset();
  if (dated) {
    const [hours, minutes] = dated.rise.split(':').map(Number);
    const utc = Math.round(dated.riseAt / 60000) % DAY_MINUTES;
    // every time zone is a multiple of 15 minutes
    offset = Math.round((hours * 60 + minutes - utc) / 15) * 15;
  }
  const local = (((Math.floor(now / 60000) + offset) % DAY_MINUTES) + DAY_MINUTES) % DAY_MINUTES;
  return `${two(Math.floor(local / 60))}:${two(local % 60)}`;
}

export const DEFAULT_DURATION_MS = 15000;

/** How long the time bar takes: the media's duration, 15 seconds when it is unknown. */
export function barMs(duration) {
  const ms = Math.round(Number(duration));
  return Number.isFinite(ms) && ms > 0 ? ms : DEFAULT_DURATION_MS;
}
