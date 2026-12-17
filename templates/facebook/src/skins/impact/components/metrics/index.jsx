import { useTranslation } from 'react-i18next';
import { useView } from '../../../../hooks/view-context';
import { textEm } from '../../../../util/fit';
import { formatCount } from '../../../../util/post';
import Icon from '../../../../components/icons';

const LABEL = { reactions: 'Reactions', comments: 'Comments', shares: 'Shares' };
const ICON = 3.8;
const NUMBER = 4;
const GAP = 2.4;

const widthOf = (label) => ICON + 0.8 + textEm(label, true) * NUMBER * 0.85;

/** The metrics that fit `width` rem (the last of the priority order falls first). */
export function fitMetrics(metrics, width, locale) {
  const out = [];
  let used = 0;
  metrics.forEach((metric) => {
    const w = widthOf(formatCount(metric.value, locale)) + (out.length ? GAP : 0);
    if (used + w <= width) {
      out.push(metric);
      used += w;
    }
  });
  return out;
}

/** Ink icon + Oswald 700 number, in a row. `color` is the ink (the plate reading color in bars). */
function Metrics({
  metrics, width, color = '#141414', size = NUMBER, align = 'start',
}) {
  const { t } = useTranslation();
  const { locale } = useView();
  const shown = fitMetrics(metrics, width, locale);
  if (shown.length === 0) {
    return null;
  }
  return (
    <div className={`metrics ${align}`} style={{ color }}>
      {shown.map((metric, i) => (
        <div key={metric.kind} className="metric" style={{ marginLeft: i ? `${GAP}rem` : 0 }}>
          <Icon name={metric.kind} color={color} size={ICON} label={t(LABEL[metric.kind])} />
          <span className="metric-number" style={{ fontSize: `${size}rem` }}>{formatCount(metric.value, locale)}</span>
        </div>
      ))}
    </div>
  );
}

export default Metrics;
