import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useView } from '../../../../hooks/view-context';
import useNaturalSize from '../../../../hooks/use-natural-size';
import useInterval from '../../../../hooks/use-interval';
import { reliefShadow } from '../../theme';
import { box, WELL_PADDING } from '../../layout';
import Icon from '../../../../components/icons';

const SLIDE_MS = 5000;

/**
 * One picture inside the well. `fit` contain: the picture box takes the aspect of the photo (so the rounded corners
 * follow the photo, not the letterbox); cover: it fills the box. Radius 1.2 rem on the <img> itself (no overflow:hidden).
 */
function Pic({
  item, inner, fit, active, fade, onFailed,
}) {
  const { t } = useTranslation();
  const { theme } = useView();
  const { size, failed } = useNaturalSize(item.src);
  useEffect(() => {
    if (failed) {
      onFailed(item.id);
    }
  }, [failed, item.id, onFailed]);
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
    width: `${w}rem`,
    height: `${h}rem`,
    left: `${(inner[0] - w) / 2}rem`,
    top: `${(inner[1] - h) / 2}rem`,
    opacity: active ? 1 : 0,
  };
  return (
    <div className={`pic${fade ? ' fade' : ''}`} style={style}>
      <img className="pic-img" alt="" src={item.src} style={{ objectFit: fit }} />
      {item.type === 'video' && active && (
        <div className="play" style={{ backgroundColor: theme.base, boxShadow: reliefShadow(theme, 'elevated1') }}>
          <Icon name="play" color={theme.accentText} size={8} label={t('Video')} />
        </div>
      )}
    </div>
  );
}

/**
 * The media well: a notched rounded box (padding 1.6 rem), the photo(s) inside; several photos crossfade (800 ms, 5 s each).
 * `rect` is [x, y, w, h] in rem. A photo that fails is dropped; none left: the well is not drawn.
 */
function MediaWell({ rect, items }) {
  const { theme, settings } = useView();
  const [dropped, setDropped] = useState({});
  const [active, setActive] = useState(0);
  const list = items.filter((item) => !dropped[item.id || item.src]);
  const count = list.length;

  useInterval(() => {
    setActive((current) => (current + 1) % Math.max(count, 1));
  }, count > 1 ? SLIDE_MS : null);

  if (count === 0) {
    return null;
  }
  const inner = [rect[2] - WELL_PADDING * 2, rect[3] - WELL_PADDING * 2];
  const current = active % count;
  return (
    <div
      className="media-well"
      style={{ ...box(rect), backgroundColor: theme.base, boxShadow: reliefShadow(theme, 'inset') }}
    >
      <div
        className="media-inner"
        style={{
          left: `${WELL_PADDING}rem`, top: `${WELL_PADDING}rem`, width: `${inner[0]}rem`, height: `${inner[1]}rem`,
        }}
      >
        {list.map((item, i) => (
          <Pic
            key={item.id || item.src}
            item={item}
            inner={inner}
            fit={settings.mediaFit}
            active={i === current}
            fade={settings.animationEnabled}
            onFailed={(id) => setDropped((d) => ({ ...d, [id || item.src]: true }))}
          />
        ))}
      </div>
    </div>
  );
}

export default MediaWell;
