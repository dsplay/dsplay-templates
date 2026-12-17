import { useView } from '../../../../hooks/view-context';
import { box } from '../../layout';
import dateLabel, { dateEm } from '../../../../util/date';
import Metrics from '../metrics';
import LogoTile from '../logo-tile';

const LOGO = [14, 7];

/**
 * Footer info beside the QR: line 1 the date (+ company logo at the right end), line 2 the metrics.
 * Fall order when there is no room: logo, date, then the last metric. `rect` [x, y, w, h] rem.
 */
function Info({
  rect, post, metrics, logo, dateSize,
}) {
  const { settings, locale, logos } = useView();
  const [x, y, w, h] = rect;
  let date = settings.showDate ? dateLabel(post.created, locale, 'full') : '';
  let withLogo = logo && logos.company.status !== 'none';
  const dateW = date ? dateEm(date) * dateSize * 1.04 : 0;
  if (date && withLogo && dateW + LOGO[0] + 1.5 > w) {
    withLogo = false;
  }
  if (date && dateW > w) {
    date = '';
  }
  const line1 = Boolean(date) || withLogo;
  return (
    <div className="info" style={box([x, y, w, h])}>
      {line1 && (
        <div className="info-line" style={{ height: `${LOGO[1]}rem` }}>
          {date && <span className="info-date" style={{ fontSize: `${dateSize}rem` }}>{date}</span>}
          {withLogo && <LogoTile rect={[w - LOGO[0], 0, LOGO[0], LOGO[1]]} />}
        </div>
      )}
      {metrics.length > 0 && <Metrics metrics={metrics} width={w} />}
    </div>
  );
}

export default Info;
