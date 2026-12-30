// What an answer ("dsplay.economic-indicators/1") becomes on screen. Pure functions, tested in model.test.js.

/** The language of the screen from the player's locale ("pt_br" -> "pt"). */
export const lngOf = (locale) => String(locale || 'en').split(/[_-]/)[0].toLowerCase() || 'en';

export const IDS = ['selic', 'ipca', 'ipca12', 'cdi'];

const monthOf = (value) => {
  const match = /^(\d{4})-(\d{2})$/.exec(typeof value === 'string' ? value : '');
  const month = match ? Number(match[2]) : 0;
  return month >= 1 && month <= 12 ? { year: Number(match[1]), month } : null;
};

const point = (item) => item && Number.isFinite(item.value) && monthOf(item.month);

/** The indicators to show, in their fixed order, each with up to twelve months (oldest first); null when the answer has none. */
export function readIndicators(result) {
  const list = result && Array.isArray(result.indicators) ? result.indicators : [];
  const found = IDS.map((id) => list.find((item) => item && item.id === id && point(item))).filter(Boolean);
  if (!found.length) return null;
  return found.map((item) => ({
    id: item.id,
    value: item.value,
    ...monthOf(item.month),
    history: (Array.isArray(item.history) ? item.history : [])
      .filter(point)
      .slice(-12)
      .map((h) => ({ value: h.value, ...monthOf(h.month) })),
  }));
}

/** "13,75": two decimals, a comma except in english. */
export function num(value, lng) {
  const fixed = value.toFixed(2);
  return lng === 'en' ? fixed : fixed.replace('.', ',');
}

export const percent = (value, lng) => `${num(value, lng)}%`;

export const DEFAULT_DURATION_MS = 15000;

/** How long the time bar takes: the media's duration, 15 seconds when it is unknown. */
export function barMs(duration) {
  const ms = Math.round(Number(duration));
  return Number.isFinite(ms) && ms > 0 ? ms : DEFAULT_DURATION_MS;
}
