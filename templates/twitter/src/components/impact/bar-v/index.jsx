import { useTranslation } from 'react-i18next';
import { useView } from '../../../hooks/view-context';
import plainText from '../../../util/text';
import { segmentsOf, shownText, initialsOf } from '../../../util/post';
import formatCount from '../../../util/metrics';
import fitText from '../../../util/fit';
import { onPlate, barTile, INK } from '../../../util/impact/palette';
import { XMark, Heart, Repost } from '../../icon';
import { Highlighted } from '../post-text';
import './style.sass';

/**
 * Barra V 200x1920: the plate with a 0.3 rem ink strip on the left; from the top: network tile, avatar, name (Oswald, 2 lines),
 * the text in a white block without shadow (up to 7 lines) and the metrics stacked. No media, no QR.
 */
function BarV({ post, user, first }) {
  const { t } = useTranslation();
  const { settings, locale } = useView();
  const ink = onPlate(settings.plate);
  const tile = barTile(ink.background);
  const fade = first && settings.animationEnabled ? ' fade-in' : '';
  const hasUser = settings.showUser && Boolean(user && (user.name || user.username));
  const message = post ? segmentsOf(plainText(post.text)) : [{ type: 'text', text: t('No posts at the moment') }];
  const fit = fitText(shownText(message), {
    width: 14.4, height: 7 * 3.0 * 1.2, base: 3.0, min: 2.6, maxLines: 7,
  });
  const name = hasUser ? String(user.name || user.username).toUpperCase() : '';
  const nameFit = hasUser ? fitText(name, {
    width: 16, height: 2 * 3.0 * 1.05, base: 3.0, min: 2.6, maxLines: 2, lineHeight: 1.05, condensed: true,
  }) : null;
  const likes = post && settings.showMetrics ? formatCount(post.likes, locale) : '';
  const shares = post && settings.showMetrics ? formatCount(post.shares, locale) : '';
  const pic = user && user.pic;
  return (
    <div className={`bar-v${fade}`} style={{ color: ink.color, backgroundColor: ink.background }}>
      {settings.showNetworkIcon && (
        <div className="vbar-tile" style={{ backgroundColor: tile.background }}><XMark color={tile.glyph} label={t('X')} /></div>
      )}
      {hasUser && (
        <>
          <div className="vbar-avatar">
            {pic ? <img alt="" src={pic} /> : <span>{initialsOf(user.name || user.username)}</span>}
          </div>
          <div className="vbar-name" style={{ fontSize: `${nameFit.size}rem`, WebkitLineClamp: nameFit.lines }}>{name}</div>
        </>
      )}
      <div className="vbar-text" style={{ fontSize: `${fit.size}rem` }}>
        <div className="vbar-text-inner" style={{ WebkitLineClamp: fit.lines }}>
          <Highlighted segments={message} plate={settings.plate} />
        </div>
      </div>
      {(likes || shares) && (
        <div className="vbar-metrics">
          {likes && <div className="vbar-metric"><span className="vbar-metric-icon"><Heart color={ink.color === INK ? INK : '#FFFFFF'} /></span>{likes}</div>}
          {shares && <div className="vbar-metric"><span className="vbar-metric-icon"><Repost color={ink.color === INK ? INK : '#FFFFFF'} /></span>{shares}</div>}
        </div>
      )}
    </div>
  );
}

export default BarV;
