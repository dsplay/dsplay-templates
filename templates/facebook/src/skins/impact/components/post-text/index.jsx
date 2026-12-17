import { useMemo } from 'react';
import { useView } from '../../../../hooks/view-context';
import { box, inset, TEXT_PADDING } from '../../layout';
import fitText, { LINE_HEIGHT } from '../../../../util/clamp';
import { tokenize } from '../../../../util/post';
import Block from '../block';

/**
 * #hashtag, @mention and phone: a marker (background `color_primary`, text by the contrast rule, 700); when the plate reads
 * with neither ink nor white, the marker is dropped (ink on paper, underlined). Link: only the domain, underlined, ink.
 */
function Rich({ text, settings }) {
  const parts = useMemo(() => tokenize(text), [text]);
  return parts.map((part, i) => {
    const key = `${i}-${part.type}`;
    if (part.type === 'text') {
      return <span key={key}>{part.shown}</span>;
    }
    if (part.type === 'link') {
      return <span key={key} className="link">{part.shown}</span>;
    }
    if (settings.plateIsUnreadable) {
      return <span key={key} className="link">{part.shown}</span>;
    }
    return (
      <span key={key} className="marker" style={{ backgroundColor: settings.plate, color: settings.onPlate }}>{part.shown}</span>
    );
  });
}

/**
 * The text block (white, border 0.6, medium hard shadow) with the post text in ink (Roboto 700). FitText by estimate; below the floor
 * the text is cut with an ellipsis (the CSS clamp is the safety net). `cfg` = { base, min, lines }. `shadow` 'm' | 'none'.
 */
function PostBlock({
  rect, text, cfg, shadow = 'm', border = 0.6, padding = TEXT_PADDING,
}) {
  const { settings } = useView();
  const area = inset(rect, padding);
  const [, , areaW, areaH] = area;
  const fit = fitText(text, {
    width: areaW, height: areaH, base: cfg.base, min: cfg.min, lines: cfg.lines, bold: true,
  });
  if (!text) {
    return null;
  }
  const room = Math.max(1, Math.floor((areaH + 0.01) / (fit.size * LINE_HEIGHT)));
  return (
    <>
      <Block rect={rect} shadow={shadow} border={border} />
      <div className="text-area" style={box(area)}>
        <div className="post-text" style={{ fontSize: `${fit.size}rem`, lineHeight: LINE_HEIGHT, WebkitLineClamp: Math.min(cfg.lines, room) }}>
          <Rich text={fit.text} settings={settings} />
        </div>
      </div>
    </>
  );
}

export default PostBlock;
