import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { INK, PAPER } from '../../util/plate';
import { LAYOUT, SHADOW, box } from '../../util/layout-impact';
import { PlayIcon } from '../icons';
import './impact.sass';

const PERIOD = 5000;
const MAX_PHOTOS = 5;

/**
 * The photos of a post, stacked: the active one has opacity 1, the others 0 (crossfade by opacity only, 800 ms, one photo every
 * 5 s, up to 5). Every image is loaded up front, so the next one is ready. A photo that fails is dropped (`onFail`); a video shows
 * its thumbnail with the play triangle (ink on a white square).
 */
export function Slides({
  items, fit, period, onFail,
}) {
  const { t } = useTranslation();
  const { settings } = useView();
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
      className={`slide${settings.animationEnabled ? ' fading' : ''}`}
      style={{ opacity: i === active % count ? 1 : 0 }}
    >
      <img alt="" src={item.src} onError={() => onFail(item.src)} style={{ objectFit: fit }} />
      {item.video && (
        <div className="play" aria-label={t('Video post')}>
          <PlayIcon color={INK} />
        </div>
      )}
    </div>
  ));
}

export { PERIOD, MAX_PHOTOS };

/**
 * The media block: the photo straight inside a thick ink border with a hard shadow (both static: the photo changes inside).
 * White letterbox for `contain`.
 */
function MediaWell({
  set, items, period, onFail,
}) {
  const { settings } = useView();
  const L = LAYOUT[set];
  const shadow = L.mediaShadow === 1.2 ? SHADOW.large : SHADOW.medium;
  const style = {
    ...box(L.media),
    border: `${L.mediaBorder}rem solid ${INK}`,
    backgroundColor: PAPER,
    boxShadow: shadow,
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
