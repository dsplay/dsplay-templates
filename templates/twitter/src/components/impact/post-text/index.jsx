import { useView } from '../../../hooks/view-context';
import { onPlate, INK } from '../../../util/impact/palette';
import { box } from '../../../util/impact/layout';
import './style.sass';

/** The post text with highlights: #hashtags, @mentions and phones as a marker in the plate color; links only as domain, underlined ink. */
export function Highlighted({ segments, plate }) {
  const marker = onPlate(plate);
  return segments.map((seg, i) => {
    const key = `${i}-${seg.text}`;
    if (seg.type === 'text') {
      return seg.text;
    }
    if (seg.type === 'link') {
      return <span key={key} className="hl hl-link" style={{ color: INK, textDecoration: 'underline' }}>{seg.text}</span>;
    }
    return <span key={key} className={`hl hl-${seg.type}`} style={{ color: marker.color, backgroundColor: marker.background }}>{seg.text}</span>;
  });
}

/** The text block content: `fit` = { size, lines } from util/fit; the ellipsis comes from -webkit-line-clamp. */
function PostText({
  rect, segments, fit, center,
}) {
  const { settings } = useView();
  return (
    <div className={`post-text${center ? ' center' : ''}`} style={box(rect)}>
      <div
        className="post-text-inner"
        style={{ fontSize: `${fit.size}rem`, WebkitLineClamp: fit.lines, maxHeight: `${fit.lines * fit.size * 1.2}rem` }}
      >
        <Highlighted segments={segments} plate={settings.plate} />
      </div>
    </div>
  );
}

export default PostText;
