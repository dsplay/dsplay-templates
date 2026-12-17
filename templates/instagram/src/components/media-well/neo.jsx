import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { reliefShadow } from '../../util/theme';
import { box } from '../../util/layout-neo';
import { PlayIcon } from '../icons';
import './neo.sass';

const PERIOD = 5000;
const MAX_PHOTOS = 5;

/**
 * The photos of a post, stacked: the active one has opacity 1, the others 0 (crossfade by opacity only, 800 ms,
 * one photo every 5 s, up to 5). Every image is loaded up front, so the next one is ready. A photo that fails is dropped
 * (`onFail`); a video shows its thumbnail with the play triangle.
 */
export function Slides({
  items, fit, period, onFail, className, imgStyle,
}) {
  const { t } = useTranslation();
  const { settings, theme } = useView();
  const [active, setActive] = useState(0);
  const count = items.length;

  useEffect(() => {
    if (count < 2) {
      return undefined;
    }
    const timer = setInterval(() => setActive((n) => (n + 1) % count), period);
    return () => clearInterval(timer);
  }, [count, period]);

  return items.map((item, i) => (
    <div
      key={item.src}
      className={`slide${settings.animationEnabled ? ' fading' : ''}${className ? ` ${className}` : ''}`}
      style={{ opacity: i === active % count ? 1 : 0 }}
    >
      <img
        alt=""
        src={item.src}
        onError={() => onFail(item.src)}
        style={{ objectFit: fit, ...imgStyle }}
      />
      {item.video && (
        <div className="play" aria-label={t('Video post')} style={{ backgroundColor: theme.base, boxShadow: reliefShadow(theme, 'elevated1') }}>
          <PlayIcon color={theme.accentText} />
        </div>
      )}
    </div>
  ));
}

export { PERIOD, MAX_PHOTOS };

/** The media well: an inset well (padding 1.6 rem so the inner shadow stays under the photo), the photo inside. */
function MediaWell({
  rect, items, period, onFail,
}) {
  const { theme, settings } = useView();
  const style = {
    ...box(rect),
    backgroundColor: theme.base,
    boxShadow: reliefShadow(theme, 'inset'),
  };
  return (
    <div className="media-well" style={style}>
      <div className="photo-area">
        <Slides items={items} fit={settings.mediaFit} period={period} onFail={onFail} />
      </div>
    </div>
  );
}

export default MediaWell;
