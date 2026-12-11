// "25/01/2024 17:14" in the pattern of the language ("01/25/2024 17:14" for en_US), no seconds. Own code, no moment/Intl.

const pad = (n) => (n < 10 ? `0${n}` : String(n));

/** @returns {string} '' for a missing or invalid date */
export default function formatPostDate(value, locale) {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) {
    return '';
  }
  const d = pad(date.getDate());
  const m = pad(date.getMonth() + 1);
  const day = /^en[_-]us$/i.test(String(locale || '')) ? `${m}/${d}` : `${d}/${m}`;
  return `${day}/${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** Short form for the bars: "25/01 17:14". */
export function formatShortDate(value, locale) {
  const full = formatPostDate(value, locale);
  return full ? full.replace(/\/\d{4}/, '') : '';
}
