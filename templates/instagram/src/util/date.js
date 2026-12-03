// The date of a post in the pattern of the screen's language, no seconds. A small table instead of moment: the date is
// the only thing it was used for, and per-language patterns are what the spec asks for ("25/01/2024 17:14").

const PATTERNS = {
  en: { date: ['M', 'D', 'Y'], sep: '/', hour12: true },
  pt: { date: ['D', 'M', 'Y'], sep: '/' },
  es: { date: ['D', 'M', 'Y'], sep: '/' },
  it: { date: ['D', 'M', 'Y'], sep: '/' },
  fr: { date: ['D', 'M', 'Y'], sep: '/' },
  de: { date: ['D', 'M', 'Y'], sep: '.' },
  nl: { date: ['D', 'M', 'Y'], sep: '-' },
};

const two = (n) => `0${n}`.slice(-2);

/** "25/01/2024 17:14" (or "01/25/2024 5:14 PM" in English); `short` = date only. '' when absent or invalid. */
export default function formatDate(created, locale, short) {
  if (!created) {
    return '';
  }
  const date = new Date(created);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  const [lng] = String(locale || 'en').toLowerCase().split(/[_-]/);
  const pattern = PATTERNS[lng] || PATTERNS.en;
  const parts = { D: two(date.getDate()), M: two(date.getMonth() + 1), Y: String(date.getFullYear()) };
  const day = pattern.date.map((key) => parts[key]).join(pattern.sep);
  if (short) {
    return day;
  }
  const hours = date.getHours();
  if (pattern.hour12) {
    return `${day} ${hours % 12 || 12}:${two(date.getMinutes())} ${hours < 12 ? 'AM' : 'PM'}`;
  }
  return `${day} ${two(hours)}:${two(date.getMinutes())}`;
}
