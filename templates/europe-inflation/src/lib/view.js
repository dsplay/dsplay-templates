import { formatNumber, number, text } from './model';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const PLACES = {
  EA: 'Euro area',
  EU: 'European Union',
  AT: 'Austria',
  BE: 'Belgium',
  BG: 'Bulgaria',
  HR: 'Croatia',
  CY: 'Cyprus',
  CZ: 'Czechia',
  DK: 'Denmark',
  EE: 'Estonia',
  FI: 'Finland',
  FR: 'France',
  DE: 'Germany',
  EL: 'Greece',
  HU: 'Hungary',
  IS: 'Iceland',
  IE: 'Ireland',
  IT: 'Italy',
  LV: 'Latvia',
  LT: 'Lithuania',
  LU: 'Luxembourg',
  MT: 'Malta',
  NL: 'Netherlands',
  NO: 'Norway',
  PL: 'Poland',
  PT: 'Portugal',
  RO: 'Romania',
  SK: 'Slovakia',
  SI: 'Slovenia',
  ES: 'Spain',
  SE: 'Sweden',
  CH: 'Switzerland',
};

const monthOf = (value, t) => {
  const m = /^(\d{4})-(\d{2})$/.exec(text(value));
  return m ? { month: t(MONTHS[Number(m[2]) - 1]), year: m[1] } : null;
};

/** What the screen shows for a `dsplay.europe-inflation/1` answer, or null when there is nothing usable. */
export default function viewOf(result, t, lng) {
  const value = number(result && result.value);
  const month = monthOf(result && result.month, t);
  const country = PLACES[result && result.country];
  if (value === null || !month || !country) return null;
  const percent = (n) => `${formatNumber(n, lng, 1)}%`;
  const before = result.previous && number(result.previous.value);
  const beforeMonth = result.previous && monthOf(result.previous.month, t);
  let detail = '';
  if (typeof before === 'number' && beforeMonth) {
    const values = { value: percent(before), month: beforeMonth.month };
    if (value > before) detail = t('Up from {{value}} in {{month}}', values);
    else if (value < before) detail = t('Down from {{value}} in {{month}}', values);
    else detail = t('Unchanged since {{month}}', values);
  }
  const rows = (Array.isArray(result.others) ? result.others : [])
    .filter((other) => other && PLACES[other.country] && number(other.value) !== null)
    .map((other) => ({ label: t(PLACES[other.country]), value: Math.max(0, other.value), text: percent(other.value) }));
  return {
    title: t('Inflation in Europe'),
    place: t(country),
    value: percent(value),
    color: null,
    note: t('Annual rate, {{month}} {{year}}', month),
    detail,
    tip: '',
    chart: rows.length ? { type: 'bars', title: t('Same month, elsewhere'), rows } : null,
    credit: t('Source: Eurostat (HICP)'),
  };
}
