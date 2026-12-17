import { useMemo } from 'react';
import { useView } from '../../../../hooks/view-context';
import { reliefShadow } from '../../theme';
import { box, inset, TEXT_PADDING } from '../../layout';
import fitText, { LINE_HEIGHT } from '../../../../util/clamp';
import { tokenize } from '../../../../util/post';

/** The text with #hashtags, @mentions and phones in the accent (700), links as the domain only, underlined. */
function Rich({ text, theme }) {
  const parts = useMemo(() => tokenize(text), [text]);
  return parts.map((part, i) => {
    const key = `${i}-${part.type}`;
    if (part.type === 'text') {
      return <span key={key}>{part.shown}</span>;
    }
    const style = { color: theme.accentText, fontWeight: 700 };
    if (part.type === 'link') {
      style.textDecoration = 'underline';
    }
    if (theme.accentText === theme.text) {
      // the accent does not read on this base: the text color, bold, underlined (hashtag and link)
      style.textDecoration = 'underline';
    }
    return <span key={key} style={style}>{part.shown}</span>;
  });
}

/**
 * The text of the post in a box. With `well` the box is a notched well and the text keeps TEXT_PADDING from its edge.
 * `cfg` = { base, min, lines }. FitText by estimate; below `min` the text is cut with an ellipsis (the CSS clamp is a safety net).
 */
function PostText({
  rect, text, cfg, well = false, padding = TEXT_PADDING, center = false,
}) {
  const { theme } = useView();
  const area = well ? inset(rect, padding) : rect;
  const [, , areaW, areaH] = area;
  const fit = useMemo(() => fitText(text, {
    width: areaW, height: areaH, base: cfg.base, min: cfg.min, lines: cfg.lines,
  }), [text, areaW, areaH, cfg.base, cfg.min, cfg.lines]);
  if (!text) {
    return null;
  }
  const room = Math.max(1, Math.floor((area[3] + 0.01) / (fit.size * LINE_HEIGHT)));
  const clampLines = Math.min(cfg.lines, room);
  const textStyle = {
    fontSize: `${fit.size}rem`, lineHeight: LINE_HEIGHT, color: theme.text, WebkitLineClamp: clampLines,
  };
  const content = (
    <div className="post-text" style={textStyle}>
      <Rich text={fit.text} theme={theme} />
    </div>
  );
  return (
    <>
      {well && <div className="text-well" style={{ ...box(rect), backgroundColor: theme.base, boxShadow: reliefShadow(theme, 'inset') }} />}
      <div className={`text-area${center ? ' center' : ''}`} style={box(area)}>{content}</div>
    </>
  );
}

export default PostText;
