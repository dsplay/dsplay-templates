import { useView } from '../../../hooks/view-context';
import { box } from '../../../util/neo/layout';
import './style.sass';

/** The post text with highlights: #hashtags, @mentions and phones in the accent color 700; links only as domain, underlined. */
export function Highlighted({ segments }) {
  const { theme } = useView();
  // when the accent does not read on the base the text color takes over: hashtags then also get an underline
  const plain = theme.accentText === theme.text;
  return segments.map((seg, i) => {
    const key = `${i}-${seg.text}`;
    if (seg.type === 'text') {
      return seg.text;
    }
    const style = { color: theme.accentText, fontWeight: 700 };
    if (seg.type === 'link' || plain) {
      style.textDecoration = 'underline';
    }
    return <span key={key} className={`hl hl-${seg.type}`} style={style}>{seg.text}</span>;
  });
}

/** The text block: `fit` = { size, lines } from util/fit; the ellipsis comes from -webkit-line-clamp. */
function PostText({ rect, segments, fit, center }) {
  const { theme } = useView();
  return (
    <div className={`post-text${center ? ' center' : ''}`} style={box(rect)}>
      <div
        className="post-text-inner"
        style={{
          fontSize: `${fit.size}rem`, color: theme.text, WebkitLineClamp: fit.lines, maxHeight: `${fit.lines * fit.size * 1.2}rem`,
        }}
      >
        <Highlighted segments={segments} />
      </div>
    </div>
  );
}

export default PostText;
