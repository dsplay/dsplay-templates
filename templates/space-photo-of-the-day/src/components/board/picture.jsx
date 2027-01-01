import { at } from './block';
import { contain, cutBy } from '../../lib/layout';

const image = (url) => ({ backgroundImage: `url("${url}")` });
const rounded = (r) => ({ borderRadius: r });

/**
 * The picture in its box. A painting is never cut: the frame follows its own shape. A photo fills the box when little of it would be cut, else it is
 * shown whole, in its own shape. In the orbit style a picture close to a square is a glowing disc.
 */
function Picture({
  url, ratio, stage, mode, whole,
}) {
  const area = stage.picture;
  const m = Math.min(stage.width, stage.height);
  if (!ratio) return null;
  if (whole) {
    const r = contain(ratio, area);
    return (
      <div className="picture picture--framed enter enter--1" style={at(r)}>
        <div className="picture__image picture__image--still" style={image(url)} />
        <div className="picture__shine" />
      </div>
    );
  }
  if (mode === 'orbit' && ratio > 0.75 && ratio < 1.34) {
    const r = contain(1, area);
    return (
      <div className="picture picture--disc enter enter--1" style={{ ...at(r), ...rounded('50%') }}>
        <div className="picture__image picture__image--zoom" style={{ ...image(url), ...rounded('50%') }} />
      </div>
    );
  }
  const fill = cutBy(ratio, area.w, area.h) < 0.22;
  const r = fill ? area : contain(ratio, area);
  return (
    <div className="picture enter enter--1" style={{ ...at(r), ...rounded(stage.full && fill ? 0 : m * 0.02) }}>
      <div className="picture__image picture__image--zoom picture__image--fill" style={image(url)} />
    </div>
  );
}

export default Picture;
