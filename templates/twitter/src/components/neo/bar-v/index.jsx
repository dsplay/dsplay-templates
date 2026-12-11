import { useTranslation } from 'react-i18next';
import { useView } from '../../../hooks/view-context';
import plainText from '../../../util/text';
import { segmentsOf, shownText, initialsOf } from '../../../util/post';
import formatCount from '../../../util/metrics';
import fitText from '../../../util/fit';
import { XMark, Heart, Repost } from '../../icon';
import { Highlighted } from '../post-text';
import './style.sass';

/** Barra V 200x1920: flat column: X glyph, avatar, name, text (up to 8 lines, ellipsis), metrics stacked. No relief, no media, no QR. */
function BarV({ post, user, first }) {
  const { t } = useTranslation();
  const { theme, settings, locale } = useView();
  const fade = first && settings.animationEnabled ? ' fade-in' : '';
  const hasUser = settings.showUser && Boolean(user && (user.name || user.username));
  const message = post ? segmentsOf(plainText(post.text)) : [{ type: 'text', text: t('No posts at the moment') }];
  const text = shownText(message);
  const fit = fitText(text, {
    width: 16, height: 8 * 3.0 * 1.2, base: 3.0, min: 2.6, maxLines: 8, bold: false,
  });
  const nameFit = hasUser ? fitText(user.name || user.username, {
    width: 16, height: 2 * 2.8 * 1.1, base: 2.8, min: 2.6, maxLines: 2, lineHeight: 1.1,
  }) : null;
  const likes = post && settings.showMetrics ? formatCount(post.likes, locale) : '';
  const shares = post && settings.showMetrics ? formatCount(post.shares, locale) : '';
  const pic = user && user.pic;
  return (
    <div className={`bar-v${fade}`} style={{ color: theme.text }}>
      {settings.showNetworkIcon && <div className="vbar-glyph"><XMark color={theme.accentText} label={t('X')} /></div>}
      {hasUser && (
        <>
          <div className="vbar-avatar" style={{ borderColor: theme.dark }}>
            {pic
              ? <img alt="" src={pic} />
              : <span style={{ color: theme.accentText }}>{initialsOf(user.name || user.username)}</span>}
          </div>
          <div className="vbar-name" style={{ fontSize: `${nameFit.size}rem`, WebkitLineClamp: nameFit.lines }}>{user.name || user.username}</div>
        </>
      )}
      <div className="vbar-text" style={{ fontSize: `${fit.size}rem`, WebkitLineClamp: fit.lines }}><Highlighted segments={message} /></div>
      {(likes || shares) && (
        <div className="vbar-metrics" style={{ color: theme.text }}>
          {likes && <div className="vbar-metric"><span className="vbar-metric-icon"><Heart color={theme.accentText} /></span>{likes}</div>}
          {shares && <div className="vbar-metric"><span className="vbar-metric-icon"><Repost color={theme.accentText} /></span>{shares}</div>}
        </div>
      )}
    </div>
  );
}

export default BarV;
