import { useView } from '../../../../hooks/view-context';
import { cleanText, shownText } from '../../../../util/post';
import dateLabel from '../../../../util/date';
import Icon from '../../../../components/icons';

/** H bar (1920x52): flat strip on the base, no relief, no media, no QR: network glyph, @user, one line of text, short date. */
function BarH({ post, user, enter }) {
  const { theme, settings, locale } = useView();
  const text = shownText(cleanText(post.text));
  const handle = settings.showUser && user ? String(user.username || user.name || '').replace(/^@/, '') : '';
  const date = settings.showDate ? dateLabel(post.created, locale, 'short') : '';
  return (
    <div className={`bar-h${enter ? ' fade-in d0' : ''}`}>
      {settings.showNetworkIcon && <Icon name="facebook" color={theme.accentText} size={3.6} />}
      {handle && (
        <span className="bar-handle" style={{ color: theme.accentText }}>
          {user.username ? `@${handle}` : handle}
        </span>
      )}
      <span className="bar-text" style={{ color: theme.text }}>{text}</span>
      {date && <span className="bar-date" style={{ color: theme.muted }}>{date}</span>}
    </div>
  );
}

export default BarH;
