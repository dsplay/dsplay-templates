import { useEffect, useState } from 'react';
import { useView } from '../../../hooks/view-context';
import { reliefShadow } from '../../../util/neo/theme';
import { box } from '../../../util/neo/layout';
import { Play } from '../../icon';
import './style.sass';

export const SLIDE_MS = 5000;

/**
 * The media well (notched, 1.6 rem of padding so the inner shadow stays under the picture). Up to 5 pictures cross-fade
 * every 5 s (opacity only, all of them already loaded). A video shows its thumbnail with a play triangle.
 * `items`: [{ src, video }]; the well stays empty (the base) while the first picture is still loading.
 */
function MediaWell({ rect, items, fit }) {
  const { theme, settings } = useView();
  const count = items.length;
  const key = items.map((item) => item.src).join('|');
  const [slide, setSlide] = useState({ key: '', index: 0 });
  const index = slide.key === key ? slide.index : 0;

  useEffect(() => {
    if (count < 2) {
      return undefined;
    }
    const timer = setInterval(() => setSlide((s) => ({ key, index: ((s.key === key ? s.index : 0) + 1) % count })), SLIDE_MS);
    return () => clearInterval(timer);
  }, [count, key]);

  const style = {
    ...box(rect),
    backgroundColor: theme.base,
    boxShadow: reliefShadow(theme, 'inset'),
  };
  const current = items[Math.min(index, Math.max(0, count - 1))];
  return (
    <div className="media-well" style={style}>
      <div className="media-slot">
        {items.map((item, i) => (
          <img
            key={item.src}
            className={`media-shot${settings.animationEnabled ? ' soft' : ''}`}
            style={{ objectFit: fit, opacity: i === index ? 1 : 0 }}
            alt=""
            src={item.src}
          />
        ))}
        {current && current.video && (
          <div className="play-tile" style={{ backgroundColor: theme.base }}>
            <Play color={theme.accentText} />
          </div>
        )}
      </div>
    </div>
  );
}

export default MediaWell;
