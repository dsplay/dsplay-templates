// What the templates read from the screen.

/** The language of the screen from the player's locale ("pt_br" -> "pt"). */
export const lngOf = (locale) => String(locale || 'en').split(/[_-]/)[0].toLowerCase() || 'en';

export const DEFAULT_DURATION_MS = 20000;

/** How long the time bar takes: the media's duration, 20 seconds when it is unknown. */
export function barMs(duration) {
  const ms = Math.round(Number(duration));
  return Number.isFinite(ms) && ms > 0 ? ms : DEFAULT_DURATION_MS;
}

export const text = (value) => (typeof value === 'string' ? value.trim() : '');
export const number = (value) => (typeof value === 'number' && Number.isFinite(value) ? value : null);

/** A number the way the language writes it. Written by hand: old WebViews format poorly. */
export function formatNumber(value, lng, decimals = 0) {
  const [whole, part] = Math.abs(value).toFixed(decimals).split('.');
  const english = lng === 'en';
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, english ? ',' : '.');
  return `${value < 0 ? '-' : ''}${grouped}${part ? `${english ? '.' : ','}${part}` : ''}`;
}
