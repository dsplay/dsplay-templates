import { LOCAL_CITY, ZONES } from './cities';

const SLOTS = [1, 2, 3, 4, 5, 6, 7, 8];

/** The media's cities in slot order (`city_01`..`city_08`), without the empty and unknown ones; the screen's own time when none is left. */
export function readCities(media) {
  const cities = SLOTS.map((n) => String((media && media[`city_0${n}`]) || '').trim())
    .filter((city) => city === LOCAL_CITY || ZONES[city]);
  return cities.length ? cities : [LOCAL_CITY];
}

/**
 * How far the device clock is from the player's, in ms, from the `timestamp` the player puts in `config` (the terminal's time, kept in step with
 * the server's). A player that does not send one gives 0, which is the device clock as it is.
 */
export function clockOffset(timestamp, now = Date.now()) {
  const reported = Number(timestamp);
  return Number.isFinite(reported) && reported > 0 ? reported - now : 0;
}

/** Minutes a zone is ahead of UTC at `instant`, from the browser's own tz database (daylight saving included); undefined if it does not know it. */
export function zoneOffset(timeZone, instant) {
  try {
    const text = new Date(instant).toLocaleString('en-US', {
      timeZone, hour12: true, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric',
    });
    // "10/11/2026, 7:08:09 AM" (a narrow no-break space may stand before AM/PM)
    const match = /(\d+)\/(\d+)\/(\d+)\D+(\d+):(\d+):(\d+)\s*([AP]M)/i.exec(text);
    if (!match) return undefined;
    const [, month, day, year, hour, minute, second, meridiem] = match;
    const hour24 = (Number(hour) % 12) + (meridiem.toUpperCase() === 'PM' ? 12 : 0);
    const wall = Date.UTC(Number(year), Number(month) - 1, Number(day), hour24, Number(minute), Number(second));
    return Math.round((wall - Math.floor(instant / 1000) * 1000) / 60000);
  } catch {
    return undefined;
  }
}

const two = (n) => (n < 10 ? `0${n}` : String(n));

/** "auto" writes the hour as the screen's language does: 12 hours for American English. */
export function useTwelveHours(format, locale) {
  if (format === '12h') return true;
  if (format === '24h') return false;
  const text = String(locale || '').toLowerCase();
  return /^en/.test(text) && !/^en[_-](gb|ie)/.test(text);
}

/** What one city's card says at `instant`. A zone the browser cannot resolve has no time rather than a wrong one. */
export function cityClock(city, instant, twelve) {
  const own = -new Date(instant).getTimezoneOffset();
  const offset = city === LOCAL_CITY ? own : zoneOffset(ZONES[city], instant);
  if (offset === undefined) {
    return {
      city, time: '--:--', suffix: '', daylight: true, difference: null,
    };
  }
  const wall = new Date(instant + offset * 60000);
  const hour = wall.getUTCHours();
  return {
    city,
    time: `${twelve ? hour % 12 || 12 : two(hour)}:${two(wall.getUTCMinutes())}`,
    suffix: twelve ? ['AM', 'PM'][hour < 12 ? 0 : 1] : '',
    daylight: hour >= 6 && hour < 18,
    weekday: wall.getUTCDay(),
    day: wall.getUTCDate(),
    month: wall.getUTCMonth(),
    difference: offset - own,
  };
}

/** "+3 h", "−2 h", "+5 h 30". */
export function differenceText(minutes) {
  const total = Math.abs(minutes);
  const rest = total % 60;
  return `${minutes < 0 ? '−' : '+'}${Math.floor(total / 60)} h${rest ? ` ${two(rest)}` : ''}`;
}

export const lngOf = (locale) => String(locale || 'en').slice(0, 2).toLowerCase();

export const barMs = (duration) => (Number(duration) > 0 ? Number(duration) : 15000);
