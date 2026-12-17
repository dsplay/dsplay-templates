import { useTranslation } from 'react-i18next';
import { useView } from '../../../hooks/view-context';
import plainText from '../../../util/text';
import { segmentsOf } from '../../../util/post';
import { formatShortDate } from '../../../util/date';
import { onPlate, barTile } from '../../../util/impact/palette';
import { XMark } from '../../icon';
import { Highlighted } from '../post-text';
import './style.sass';

/**
 * Barra H 1920x52: the plate, a 0.3 rem ink strip above and below, the network tile (ink with a plate/white glyph), @user,
 * one line of text straight on the plate and the short date. No block, no shadow, no media, no QR.
 */
function BarH({ post, user, first }) {
  const { t } = useTranslation();
  const { stage, settings, locale } = useView();
  const ink = onPlate(settings.plate);
  const fade = first && settings.animationEnabled ? ' fade-in' : '';
  const handle = settings.showUser && user && user.username ? `@${user.username}` : (settings.showUser && user && user.name) || '';
  const message = post ? segmentsOf(plainText(post.text)) : [{ type: 'text', text: t('No posts at the moment') }];
  const date = post && settings.showDate && stage.w >= 120 ? formatShortDate(post.created, locale) : '';
  // when neither ink nor white reads on the plate, the whole bar turns paper (onPlate)
  const background = ink.background;
  const tile = barTile(background);
  return (
    <div className={`bar-h${fade}`} style={{ color: ink.color, backgroundColor: background }}>
      {settings.showNetworkIcon && (
        <span className="bar-tile" style={{ backgroundColor: tile.background }}><XMark color={tile.glyph} label={t('X')} /></span>
      )}
      {handle && <span className="bar-handle">{handle}</span>}
      <span className="bar-text"><Highlighted segments={message} plate={settings.plate} /></span>
      {date && <span className="bar-date">{date}</span>}
    </div>
  );
}

export default BarH;
