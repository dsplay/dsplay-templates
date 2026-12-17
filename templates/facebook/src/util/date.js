// The date of a post, our own formatting (no Intl/ICU: old WebViews ship without it).

const pad = (n) => (n < 10 ? `0${n}` : String(n));

/** A Date from the ISO string of the post ("2024-01-20T13:35:03+0000" has no colon in the offset), or null. */
export function parseCreated(value) {
  if (!value) {
    return null;
  }
  const fixed = String(value).trim().replace(/([+-]\d{2})(\d{2})$/, '$1:$2');
  const date = new Date(fixed);
  return Number.isNaN(date.getTime()) ? null : date;
}

const usOrder = (locale) => /^en_us$/i.test(String(locale || '')) || /^en$/i.test(String(locale || ''));

/**
 * @param {string} created ISO date of the post
 * @param {string} locale "pt_BR", "en_US"...
 * @param {'full' | 'date' | 'short'} kind "20/01/2024 13:35", "20/01/2024", "20/01"; '' for a bad date
 */
export default function dateLabel(created, locale, kind = 'full') {
  const date = parseCreated(created);
  if (!date) {
    return '';
  }
  const d = pad(date.getDate());
  const m = pad(date.getMonth() + 1);
  const y = date.getFullYear();
  const day = usOrder(locale) ? `${m}/${d}` : `${d}/${m}`;
  if (kind === 'short') {
    return day;
  }
  const text = `${day}/${y}`;
  return kind === 'date' ? text : `${text} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** Width of a date label in em (Roboto digits are 0.56 em; the generic estimate is too wide for numbers). */
export function dateEm(label) {
  return String(label).split('').reduce((sum, c) => {
    if (c === '/') return sum + 0.38;
    if (c === ':') return sum + 0.26;
    if (c === ' ') return sum + 0.25;
    return sum + 0.57;
  }, 0);
}
