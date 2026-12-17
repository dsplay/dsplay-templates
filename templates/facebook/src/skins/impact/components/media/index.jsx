import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useView } from '../../../../hooks/view-context';
import useNaturalSize from '../../../../hooks/use-natural-size';
import useInterval from '../../../../hooks/use-interval';
import { box } from '../../layout';
import Icon from '../../../../components/icons';

const SLIDE_MS = 5000;

/** One picture inside the block: `contain` leaves white (the letterbox is paper), `cover` fills. No radius, no shadow on the photo. */
function Pic({
  item, inner, fit, active, fade, onFailed,
}) {
  const { t } = useTranslation();
  const { size, failed } = useNaturalSize(item.src);
  useEffect(() => {
    if (failed) {
      onFailed();
    }
  }, [failed, onFailed]);
  if (!size) {
    return null;
  }
  let w = inner[0];
  let h = inner[1];
  if (fit === 'contain') {
    const scale = Math.min(inner[0] / size.w, inner[1] / size.h);
    w = size.w * scale;
    h = size.h * scale;
  }
  const style = {
    width: `${w}rem`, height: `${h}rem`, left: `${(inner[0] - w) / 2}rem`, top: `${(inner[1] - h) / 2}rem`, opacity: active ? 1 : 0,
  };
  return (
    <div className={`pic${fade ? ' fade' : ''}`} style={style}>
      <img className="pic-img" alt="" src={item.src} style={{ objectFit: fit }} />
      {item.type === 'video' && active && (
        <div className="play"><Icon name="play" color="#141414" size={5} label={t('Video')} /></div>
      )}
    </div>
  );
}

/**
 * The media block: the photo straight inside a thick ink border (1.0 rem; 0.6 small) with a hard shadow; several photos crossfade
 * (800 ms, 5 s each) INSIDE the static block. A photo that fails is dropped; none left: no block.
 * `rect` [x, y, w, h] rem; `border` rem; `shadow` 'l' | 'm'.
 */
function MediaBlock({
  rect, border, shadow, items,
}) {
  const { settings } = useView();
  const [dropped, setDropped] = useState({});
  const [active, setActive] = useState(0);
  const list = items.filter((item) => !dropped[item.src]);
  const count = list.length;

  useInterval(() => {
    setActive((current) => (current + 1) % Math.max(count, 1));
  }, count > 1 ? SLIDE_MS : null);

  if (count === 0) {
    return null;
  }
  const inner = [rect[2] - border * 2, rect[3] - border * 2];
  const current = active % count;
  return (
    <div className={`media-block sh-${shadow}`} style={{ ...box(rect), borderWidth: `${border}rem` }}>
      <div className="media-inner" style={{ width: `${inner[0]}rem`, height: `${inner[1]}rem` }}>
        {list.map((item, i) => (
          <Pic
            key={item.id || item.src}
            item={item}
            inner={inner}
            fit={settings.mediaFit}
            active={i === current}
            fade={settings.animationEnabled}
            onFailed={() => setDropped((d) => ({ ...d, [item.src]: true }))}
          />
        ))}
      </div>
    </div>
  );
}

export default MediaBlock;
