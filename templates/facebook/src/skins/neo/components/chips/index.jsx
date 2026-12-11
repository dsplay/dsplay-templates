import { useTranslation } from 'react-i18next';
import { useView } from '../../../../hooks/view-context';
import { reliefShadow } from '../../theme';
import { textEm } from '../../../../util/fit';
import { formatCount } from '../../../../util/post';
import Icon from '../../../../components/icons';

const LABEL = { reactions: 'Reactions', comments: 'Comments', shares: 'Shares' };
const PAD = 1.6;
const ICON = 3.6;
const NUMBER = 4.0;
const GAP = 1.4;

const widthOf = (label) => PAD * 2 + ICON + 1 + textEm(label, true) * NUMBER;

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

/** Raised chips: accent icon + 700 number. `align` 'start' | 'end'; `height` in rem. */
function Chips({
  metrics, width, height = 8.4, align = 'start',
}) {
  const { t } = useTranslation();
  const { theme, locale } = useView();
  const shown = fitMetrics(metrics, width, locale);
  if (shown.length === 0) {
    return null;
  }
  return (
    <div className={`chips ${align}`} style={{ height: `${height}rem` }}>
      {shown.map((metric, i) => (
        <div
          key={metric.kind}
          className="chip"
          style={{
            backgroundColor: theme.base,
            boxShadow: reliefShadow(theme, 'elevated1'),
            marginLeft: i && align === 'start' ? `${GAP}rem` : 0,
            marginRight: i && align === 'end' ? `${GAP}rem` : 0,
          }}
        >
          <Icon name={metric.kind} color={theme.accentText} size={ICON} label={t(LABEL[metric.kind])} />
          <span className="chip-number" style={{ color: theme.text, fontSize: `${NUMBER}rem` }}>
            {formatCount(metric.value, locale)}
          </span>
        </div>
      ))}
    </div>
  );
}

export default Chips;
