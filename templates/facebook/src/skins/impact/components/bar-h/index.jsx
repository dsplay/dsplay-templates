import { useView } from '../../../../hooks/view-context';
import { cleanText, shownText } from '../../../../util/post';
import dateLabel from '../../../../util/date';
import { PAPER } from '../../ink';
import { contrast } from '../../../../util/color';
import Icon from '../../../../components/icons';

/**
 * H bar (1920x52): the flat plate with an ink strip (0.3 rem) on top and bottom, no blocks, no shadow, no QR.
 * Network tile (ink, glyph in the plate color), @user, one line of text straight on the plate (ink, or white by the contrast rule;
 * when neither reads, the whole bar turns paper), short date.
 */
function BarH({ post, user, enter }) {
  const { settings, locale } = useView();
  const text = shownText(cleanText(post.text));
  const handle = settings.showUser && user ? String(user.username || user.name || '').replace(/^@/, '') : '';
  const date = settings.showDate ? dateLabel(post.created, locale, 'short') : '';
  const paper = settings.plateIsUnreadable;
  const color = paper ? settings.ink : settings.onPlate;
  const glyph = !paper && contrast(settings.plate, settings.ink) >= 4.5 ? settings.plate : PAPER;
  return (
    <div className={`bar-h${enter ? ' fade-in d0' : ''}`} style={{ backgroundColor: paper ? PAPER : 'transparent', color }}>
      <div className="strip top" />
      <div className="strip bottom" />
      {settings.showNetworkIcon && (
        <div className="bar-tile"><Icon name="facebook" color={glyph} size={2.6} /></div>
      )}
      {handle && <span className="bar-handle">{user.username ? `@${handle}` : handle}</span>}
      <span className="bar-text">{text}</span>
      {date && <span className="bar-date">{date}</span>}
    </div>
  );
}

export default BarH;
