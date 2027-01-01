import { text } from './model';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const SEVERITY_COLORS = {
  Extreme: '#e03131', Severe: '#e03131', Moderate: '#f2b705', Minor: '#f2b705', Unknown: '#f2b705',
};

const severityName = (severity, t) => {
  if (severity === 'Extreme') return t('Extreme');
  if (severity === 'Severe') return t('Severe');
  if (severity === 'Moderate') return t('Moderate');
  if (severity === 'Minor') return t('Minor');
  return t('Unknown severity');
};

/** The place's own clock, as the answer writes it: `YYYY-MM-DDTHH:mm`. */
function clock(value, lng, t) {
  const m = /^\d{4}-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(text(value));
  if (!m) return null;
  const hour = Number(m[3]);
  const time = lng === 'en' ? `${hour % 12 || 12}:${m[4]} ${hour < 12 ? 'AM' : 'PM'}` : `${m[3]}:${m[4]}`;
  return { time, date: `${Number(m[2])} ${t(MONTHS[Number(m[1]) - 1])}` };
}

const alertsOf = (result) => (result && Array.isArray(result.alerts) ? result.alerts.filter((a) => a && text(a.event)) : null);

export const alertCount = (result) => (alertsOf(result) || []).length;

/** What the screen shows for a `dsplay.weather-alerts/1` answer, or null when there is nothing usable. The alert's own text is left in English, as issued. */
export default function viewOf(result, t, lng, index = 0) {
  const alerts = alertsOf(result);
  const checked = clock(result && result.checkedAt, lng, t);
  if (!alerts || !checked) return null;
  const place = text(result.place);
  const base = {
    // a name that came from Google carries its credit right by it
    google: !!place && result.placeSource === 'google',
    title: t('Weather alerts'),
    chart: null,
    credit: t('Source: National Weather Service'),
  };
  const alert = alerts[index % (alerts.length || 1)];
  if (!alert) {
    return {
      ...base,
      place: place || t('This location'),
      value: t('No active alerts'),
      color: '#2f9e44',
      note: t('Checked at {{time}}', { time: checked.time }),
      detail: '',
      tip: t('This screen keeps checking for new alerts.'),
    };
  }
  const until = clock(alert.until, lng, t);
  const areas = text(alert.areas);
  return {
    ...base,
    place: place || areas.split(';')[0] || t('This location'),
    value: alert.event,
    color: SEVERITY_COLORS[alert.severity] || SEVERITY_COLORS.Unknown,
    note: [severityName(alert.severity, t), until ? t('until {{time}}', { time: `${until.date}, ${until.time}` }) : ''].filter(Boolean).join(' · '),
    detail: areas,
    tip: text(alert.instruction) || t('Follow the guidance of local authorities.'),
  };
}
