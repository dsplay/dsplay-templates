import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import formatDate from '../../util/date';
import { tokenize } from '../../util/post';
import { INK, PAPER } from '../../util/plate';
import Avatar from '../avatar';
import Chips from '../chips';
import Seal from '../seal';
import { Tokens } from '../caption';
import './impact.sass';

/**
 * The H bar (1920x52): the plate itself (paper when no ink reads on the color), a 0.3 rem ink band on top and bottom, the
 * network tile - @user - one line of text straight on the plate - short date. No block, no shadow, no media, no QR.
 */
export function BarH({ post, user, locale }) {
  const { t } = useTranslation();
  const { settings, stage, onPlate } = useView();
  const empty = !post;
  const text = empty ? t('No posts at the moment') : String(post.text == null ? '' : post.text).replace(/\s+/g, ' ').trim();
  const username = !empty && settings.showUser && user && user.username ? `@${String(user.username).replace(/^@/, '')}` : '';
  const dateText = !empty && settings.showDate && stage.w >= 100 ? formatDate(post.created, locale, true) : '';
  return (
    <div className="bar-h" style={{ color: onPlate.color, borderColor: INK }}>
      {settings.showNetworkIcon && <Seal size={4} tone="ink" border={0} />}
      {username && <div className="bar-user">{username}</div>}
      <div className="bar-line"><Tokens tokens={tokenize(text)} flat /></div>
      {dateText && <div className="bar-date">{dateText}</div>}
    </div>
  );
}

/**
 * The V bar (200x1920): the plate, a 0.3 rem ink band on each side; top to bottom: network tile, avatar, name (Oswald),
 * the text in a white block without shadow, the metrics. A long word is never split.
 */
export function BarV({ post, user }) {
  const { t } = useTranslation();
  const { settings, onPlate } = useView();
  const empty = !post;
  const text = empty ? t('No posts at the moment') : String(post.text == null ? '' : post.text).trim();
  const name = (user && user.name) || '';
  const pic = (user && user.pic) || '';
  const showUser = !empty && settings.showUser && Boolean(user);
  return (
    <div className="bar-v" style={{ color: onPlate.color, borderColor: INK }}>
      {settings.showNetworkIcon && <div className="bar-tile"><Seal size={8} tone="ink" border={0} /></div>}
      {showUser && <div className="bar-avatar"><Avatar src={pic} name={name} size={10} border={0.3} /></div>}
      {showUser && name && <div className="bar-name">{name}</div>}
      {text && (
        <div className="bar-text" style={{ color: INK, backgroundColor: PAPER }}>
          <div className="bar-text-inner"><Tokens tokens={tokenize(text)} /></div>
        </div>
      )}
      {!empty && settings.showMetrics && <Chips column post={post} size={3.0} color={onPlate.color} />}
    </div>
  );
}
