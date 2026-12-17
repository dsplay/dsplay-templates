import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import formatDate from '../../util/date';
import { tokenize } from '../../util/post';
import Avatar from '../avatar';
import Chips from '../chips';
import { Tokens } from '../caption';
import { InstagramIcon } from '../icons';
import './neo.sass';

/** The H bar (1920x52): flat strip, glyph - @user - one line of text - short date. No relief, no media, no QR. */
export function BarH({ post, user, locale }) {
  const { t } = useTranslation();
  const { theme, settings, stage } = useView();
  const empty = !post;
  const text = empty ? t('No posts at the moment') : String(post.text == null ? '' : post.text).replace(/\s+/g, ' ').trim();
  const username = !empty && settings.showUser && user && user.username ? `@${String(user.username).replace(/^@/, '')}` : '';
  const dateText = !empty && settings.showDate && stage.w >= 100 ? formatDate(post.created, locale, true) : '';
  return (
    <div className="bar-h">
      {settings.showNetworkIcon && (
        <div className="bar-glyph"><InstagramIcon color={theme.accentText} label={t('Instagram')} /></div>
      )}
      {username && <div className="bar-user" style={{ color: theme.accentText }}>{username}</div>}
      <div className="bar-line" style={{ color: theme.text }}>
        <Tokens tokens={tokenize(text)} />
      </div>
      {dateText && <div className="bar-date" style={{ color: theme.muted }}>{dateText}</div>}
    </div>
  );
}

/** The V bar (200x1920): flat column, top to bottom: glyph, avatar, name, text, metrics. */
export function BarV({ post, user }) {
  const { t } = useTranslation();
  const { theme, settings } = useView();
  const empty = !post;
  const text = empty ? t('No posts at the moment') : String(post.text == null ? '' : post.text).trim();
  const name = (user && user.name) || '';
  const pic = (user && user.pic) || '';
  const showUser = !empty && settings.showUser && Boolean(user);
  return (
    <div className="bar-v">
      {settings.showNetworkIcon && (
        <div className="bar-glyph"><InstagramIcon color={theme.accentText} label={t('Instagram')} /></div>
      )}
      {showUser && <div className="bar-avatar"><Avatar flat src={pic} name={name} size={10} /></div>}
      {showUser && name && <div className="bar-name" style={{ color: theme.text }}>{name}</div>}
      {text && <div className="bar-text" style={{ color: theme.text }}><Tokens tokens={tokenize(text)} /></div>}
      {!empty && settings.showMetrics && <Chips column post={post} size={3.0} />}
    </div>
  );
}
