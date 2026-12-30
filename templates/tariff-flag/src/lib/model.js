// What an answer ("tariff-flag/1") becomes on screen. Pure functions, tested in model.test.js.

export const SCHEMA = 'tariff-flag/1';

/** The language of the screen from the player's locale ("pt_br" -> "pt"). */
export const lngOf = (locale) => String(locale || 'en').split(/[_-]/)[0].toLowerCase() || 'en';

export const FLAG_IDS = ['green', 'yellow', 'red1', 'red2', 'scarcity'];

const monthOf = (value) => {
  const match = /^(\d{4})-(\d{2})/.exec(typeof value === 'string' ? value : '');
  const month = match ? Number(match[2]) : 0;
  return month >= 1 && month <= 12 ? { year: Number(match[1]), month } : null;
};

const known = (item) => item && FLAG_IDS.indexOf(item.flag) >= 0 && monthOf(item.month);

/** The month on screen with its flag, its cost and up to six months of history (oldest first); null when the answer has none. */
export function readFlag(result) {
  if (!known(result) || !Number.isFinite(result.costPer100kWh)) return null;
  const history = (Array.isArray(result.history) ? result.history : [])
    .filter(known)
    .slice(-6)
    .map((item) => ({ flag: item.flag, ...monthOf(item.month) }));
  return {
    flag: result.flag, cost: result.costPer100kWh, history, ...monthOf(result.month),
  };
}

/** "R$ 1,885": at least two decimals, a third when the price has one; a comma except in english. */
export function money(value, lng) {
  const fixed = value.toFixed(3).replace(/0$/, '');
  return `R$ ${lng === 'en' ? fixed : fixed.replace('.', ',')}`;
}

export const DEFAULT_DURATION_MS = 15000;

/** How long the time bar takes: the media's duration, 15 seconds when it is unknown. */
export function barMs(duration) {
  const ms = Math.round(Number(duration));
  return Number.isFinite(ms) && ms > 0 ? ms : DEFAULT_DURATION_MS;
}
