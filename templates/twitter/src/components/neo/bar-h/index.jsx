import { useTranslation } from 'react-i18next';
import { useView } from '../../../hooks/view-context';
import plainText from '../../../util/text';
import { segmentsOf } from '../../../util/post';
import { formatShortDate } from '../../../util/date';
import { XMark } from '../../icon';
import { Highlighted } from '../post-text';
import './style.sass';

/** Barra H 1920x52: flat strip, one line: X glyph, @user, text (ellipsis), short date. No relief, no media, no QR. */
function BarH({ post, user, first }) {
  const { t } = useTranslation();
  const {
    theme, stage, settings, locale,
  } = useView();
  const fade = first && settings.animationEnabled ? ' fade-in' : '';
  const handle = settings.showUser && user && user.username ? `@${user.username}` : (settings.showUser && user && user.name) || '';
  const message = post ? segmentsOf(plainText(post.text)) : [{ type: 'text', text: t('No posts at the moment') }];
  const date = post && settings.showDate && stage.w >= 120 ? formatShortDate(post.created, locale) : '';
  return (
    <div className={`bar-h${fade}`} style={{ color: theme.text }}>
      {settings.showNetworkIcon && <span className="bar-glyph"><XMark color={theme.accentText} label={t('X')} /></span>}
      {handle && <span className="bar-handle" style={{ color: theme.accentText }}>{handle}</span>}
      <span className="bar-text"><Highlighted segments={message} /></span>
      {date && <span className="bar-date" style={{ color: theme.muted }}>{date}</span>}
    </div>
  );
}

export default BarH;
