// Likes and reposts: "12,3 mil" / "12.3K" / "12,3 Mio." above 9.999 (spec twitter-neo, section 5). Own tables, no Intl.

const FORMATS = {
  pt: { dec: ',', k: ' mil', m: ' mi' },
  es: { dec: ',', k: ' mil', m: ' M' },
  it: { dec: ',', k: ' mila', m: ' Mln' },
  de: { dec: ',', k: ' Tsd.', m: ' Mio.' },
  nl: { dec: ',', k: 'K', m: ' mln.' },
  en: { dec: '.', k: 'K', m: 'M' },
};

export function languageOf(locale) {
  const [lng] = String(locale || 'en').toLowerCase().split(/[_-]/);
  return FORMATS[lng] ? lng : 'en';
}

function oneDecimal(value, dec) {
  const rounded = Math.round(value * 10) / 10;
  return String(rounded).replace('.', dec);
}

/** The number of a metric, or '' when it is missing or not a positive number (no zero is ever shown). */
export default function formatCount(value, locale) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) {
    return '';
  }
  const f = FORMATS[languageOf(locale)];
  if (n <= 9999) {
    return String(Math.round(n));
  }
  if (n < 1000000) {
    return oneDecimal(n / 1000, f.dec) + f.k;
  }
  return oneDecimal(n / 1000000, f.dec) + f.m;
}
