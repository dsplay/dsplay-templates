import { useEffect, useState } from 'react';
import { useView } from '../../../hooks/view-context';
import Block from '../block';
import { INK } from '../../../util/impact/palette';
import { Play } from '../../icon';
import './style.sass';

export const SLIDE_MS = 5000;

/**
 * The media block: the picture straight in a block with a thick ink border and a hard shadow; the letterbox of `contain` is white.
 * Up to 5 pictures cross-fade every 5 s (opacity only, inside the static block). A video shows its thumbnail with a play triangle.
 * `items`: [{ src, video }]; the block stays empty (white) while the first picture is still loading.
 */
function MediaWell({ media, items, fit }) {
  const { settings } = useView();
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

  const current = items[Math.min(index, Math.max(0, count - 1))];
  return (
    <Block rect={media.rect} border={media.border} shadow={media.shadow}>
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
          <div className="play-tile">
            <Play color={INK} />
          </div>
        )}
      </div>
    </Block>
  );
}

export default MediaWell;
