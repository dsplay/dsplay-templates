import { formatNumber, number } from './model';

const REGIONS = [
  'North Scotland',
  'South Scotland',
  'North West England',
  'North East England',
  'Yorkshire',
  'North Wales and Merseyside',
  'South Wales',
  'West Midlands',
  'East Midlands',
  'East England',
  'South West England',
  'South England',
  'London',
  'South East England',
  'England',
  'Scotland',
  'Wales',
  'Great Britain',
];

const INDEXES = {
  'very low': { color: '#2f9e44' }, low: { color: '#2f9e44' }, moderate: { color: '#f2b705' }, high: { color: '#f76707' }, 'very high': { color: '#e03131' },
};

const noteOf = (index, t) => {
  if (index === 'very low') return t('Very low carbon intensity right now');
  if (index === 'low') return t('Low carbon intensity right now');
  if (index === 'moderate') return t('Moderate carbon intensity right now');
  if (index === 'high') return t('High carbon intensity right now');
  return t('Very high carbon intensity right now');
};

const fuelOf = (fuel, t) => {
  if (fuel === 'gas') return t('Gas');
  if (fuel === 'imports') return t('Imports');
  if (fuel === 'wind') return t('Wind');
  if (fuel === 'biomass') return t('Biomass');
  if (fuel === 'nuclear') return t('Nuclear');
  if (fuel === 'solar') return t('Solar');
  if (fuel === 'hydro') return t('Hydro');
  if (fuel === 'coal') return t('Coal');
  return t('Other');
};

/** An instant on the screen's own clock. */
const time = (value) => {
  const at = new Date(value);
  const two = (n) => (n < 10 ? `0${n}` : `${n}`);
  return Number.isNaN(at.getTime()) ? '' : `${two(at.getHours())}:${two(at.getMinutes())}`;
};

/** What the screen shows for a `dsplay.cleaner-energy/1` answer, or null when there is nothing usable. */
export default function viewOf(result, t, lng) {
  const intensity = number(result && result.intensity);
  const level = result && INDEXES[result.index];
  const region = result && REGIONS[result.region - 1];
  if (intensity === null || !level || !region) return null;
  const rows = (Array.isArray(result.mix) ? result.mix : [])
    .filter((m) => m && number(m.percent) !== null)
    .map((m) => ({ label: fuelOf(m.fuel, t), value: m.percent, text: `${formatNumber(m.percent, lng)}%` }));
  const cleaner = time(result.cleanerFrom);
  const high = result.index === 'high' || result.index === 'very high';
  let tip = t('If you can, run heavy appliances later.');
  if (!high) tip = result.index === 'moderate' ? t('A moment like any other to use electricity.') : t('A good time to use electricity.');
  const from = time(result.from);
  const to = time(result.to);
  return {
    title: t('Cleaner energy'),
    place: t(region),
    value: `${formatNumber(intensity, lng)} gCO₂/kWh`,
    color: level.color,
    note: noteOf(result.index, t),
    detail: cleaner ? t('Next cleaner window starts around {{time}}', { time: cleaner }) : [from, to].filter(Boolean).join(' – '),
    tip,
    chart: rows.length ? { type: 'bars', title: t('Where the electricity comes from'), rows } : null,
    credit: 'Carbon Intensity API (NESO) · CC BY 4.0',
  };
}
