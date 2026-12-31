// What an answer ("digital-security-tip/1") becomes on screen. Pure functions, tested in model.test.js.

export const SCHEMA = 'digital-security-tip/1';

/** The language of the screen from the player's locale ("pt_br" -> "pt"). */
export const lngOf = (locale) => String(locale || 'en').split(/[_-]/)[0].toLowerCase() || 'en';

/** How many times this media was played, as a whole number from 0 up (the player's counter; anything else counts as 0). */
export function normalizeIteration(iteration) {
  const n = Math.floor(Number(iteration));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

const text = (value) => (typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : '');

/** The usable tips of an answer: the ones with a tip to show; the detail is optional. */
export function readTips(result) {
  const list = result && Array.isArray(result.tips) ? result.tips : [];
  return list
    .filter((item) => item && text(item.tip))
    .map((item) => ({ id: typeof item.id === 'string' ? item.id : '', tip: text(item.tip), detail: text(item.detail) }));
}

/** The tip of this play: `tips[iteration % tips.length]`. */
export function pickTip(tips, iteration) {
  if (tips.length === 0) return null;
  return tips[normalizeIteration(iteration) % tips.length];
}

export const DEFAULT_DURATION_MS = 15000;

/** How long the time bar takes: the media's duration, 15 seconds when it is unknown. */
export function barMs(duration) {
  const ms = Math.round(Number(duration));
  return Number.isFinite(ms) && ms > 0 ? ms : DEFAULT_DURATION_MS;
}
