import { useView } from '../../../../hooks/view-context';
import { box } from '../../layout';
import dateLabel, { dateEm } from '../../../../util/date';
import Chips from '../chips';
import LogoTile from '../logo-tile';

const DATE_SIZE = 3.6;
const LOGO = [14, 7];

/**
 * Footer info beside the QR: line 1 date (+ company logo tile at the right end), line 2 the chips.
 * Fall order when there is no room: logo, date, then the last chip. `rect` [x, y, w, h] rem.
 */
function Info({ rect, post, metrics, logo }) {
  const {
    theme, settings, locale, logos,
  } = useView();
  const [x, y, w, h] = rect;
  let date = settings.showDate ? dateLabel(post.created, locale, 'full') : '';
  let withLogo = logo && logos.company.status !== 'none';
  const dateW = date ? dateEm(date) * DATE_SIZE : 0;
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
          {date && <span className="info-date" style={{ color: theme.muted, fontSize: `${DATE_SIZE}rem` }}>{date}</span>}
          {withLogo && <LogoTile rect={[w - LOGO[0], 0, LOGO[0], LOGO[1]]} />}
        </div>
      )}
      {metrics.length > 0 && <Chips metrics={metrics} width={w} />}
    </div>
  );
}

export default Info;
