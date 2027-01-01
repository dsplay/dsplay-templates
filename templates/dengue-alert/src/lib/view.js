import { formatNumber, number, text } from './model';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const LEVELS = ['Low', 'Attention', 'Alert', 'Emergency'];
const COLORS = ['#2f9e44', '#f2b705', '#f76707', '#e03131'];

const day = (iso) => /^(\d{4})-(\d{2})-(\d{2})$/.exec(text(iso));

function range(from, to, t) {
  const a = day(from);
  const b = day(to);
  if (!a || !b) return '';
  const name = (m) => t(MONTHS[Number(m) - 1]);
  const end = `${Number(b[3])} ${name(b[2])}`;
  return `${Number(a[3])}${a[2] === b[2] ? '' : ` ${name(a[2])}`}–${end}`;
}

function movement(trend, weeks, t) {
  if (trend !== 'up' && trend !== 'down') return t('Steady');
  if (weeks === 1) return trend === 'up' ? t('Rising for 1 week') : t('Falling for 1 week');
  return trend === 'up' ? t('Rising for {{count}} weeks', { count: weeks }) : t('Falling for {{count}} weeks', { count: weeks });
}

/** What the screen shows for a `dsplay.dengue-alert/1` answer, or null when there is nothing usable. */
export default function viewOf(result, t, lng) {
  const level = number(result && result.level);
  const cases = number(result && result.cases);
  const name = text(result && result.city);
  if (!name || cases === null || level === null || level < 1 || level > 4) return null;
  const rows = (Array.isArray(result.weeks) ? result.weeks : [])
    .filter((week) => week && number(week.cases) !== null)
    .map((week) => ({
      label: `S${week.week}`,
      value: week.cases,
      text: week.cases >= 10000 ? `${formatNumber(week.cases / 1000, lng, 0)}k` : formatNumber(week.cases, lng),
      color: COLORS[Math.min(4, Math.max(1, week.level)) - 1],
    }));
  const per100k = number(result.per100k);
  const dates = range(result.from, result.to, t);
  return {
    title: t('Dengue alert'),
    place: [name, text(result.state)].filter(Boolean).join(' · '),
    value: t(LEVELS[level - 1]),
    color: COLORS[level - 1],
    note: t('{{count}} estimated cases in the week', { count: formatNumber(cases, lng) }),
    detail: [per100k === null ? '' : t('{{value}} per 100,000 people', { value: formatNumber(per100k, lng) }), movement(result.trend, number(result.trendWeeks) || 1, t)].filter(Boolean).join(' · '),
    tip: level >= 3 ? t('Fever and body ache? See a doctor and do not take anti-inflammatories.') : t('Get rid of standing water in pots, tyres and gutters.'),
    chart: rows.length ? { type: 'columns', title: t('Estimated cases per week'), rows } : null,
    credit: [t('Source: InfoDengue (Fiocruz/FGV)'), dates].filter(Boolean).join(' · '),
  };
}
