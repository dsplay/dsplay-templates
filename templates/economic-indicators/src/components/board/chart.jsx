import { LOOK } from '@style';
import { oneLine } from '../../lib/layout';
import {
  areaPath, bars, linePath, points,
} from '../../lib/chart';
import { num } from '../../lib/model';

/** The last months of one indicator: a line, or bars (which may go below zero). Month names and values are drawn only where they can be read. */
function Chart({
  box, data, kind, head, names, lng, short,
}) {
  if (data.length < 2) return null;
  const headSize = head && box.h >= 130 ? oneLine(head, box.w, Math.min(box.h * 0.1, box.w / 18), 0.57) : 0;
  const width = box.w;
  const height = box.h - headSize * 1.6;
  const showMonths = height > 60;
  const showValues = height > 120 && width > 300;
  const size = Math.min(height * 0.1, width / 30);
  // on a narrow column twelve names cannot be read: only the first and the last month are written, larger
  const sparse = size < 9;
  const monthSize = sparse ? 11 : size;
  // every third month where twelve names would touch
  const every = width / data.length < size * 2.4 ? 3 : 1;
  const monthSpace = showMonths ? monthSize * 1.5 : 0;
  const valueSpace = showValues ? size * 1.6 : 4;
  const values = data.map((h) => h.value);
  const under = kind === 'bars' && values.some((v) => v < 0) ? valueSpace : 0;
  const zone = height - monthSpace - valueSpace - under;

  const label = (key, x, y, text, color, fontSize = size) => (
    <div
      key={key}
      className="chart__label"
      style={{
        left: x - width / 12, top: y, width: width / 6, fontSize, color,
      }}
    >
      {text}
    </div>
  );
  const months = (xOf) => data.map((h, i) => (
    showMonths && (sparse ? i === 0 || i === data.length - 1 : (data.length - 1 - i) % every === 0)
      ? label(`m${i}`, xOf(i), height - monthSize * 1.25, names[i], LOOK.sub, monthSize)
      : null
  ));

  let drawing;
  if (kind === 'bars') {
    const column = width / data.length;
    const shapes = bars(values, zone);
    drawing = (
      <>
        {shapes.map((bar, i) => {
          let color = values[i] < 0 ? LOOK.sub : LOOK.accent;
          if (i === data.length - 1) color = LOOK.last;
          return (
            <div
              key={`b${names[i]}-${data[i].year}`}
              className={`chart__bar chart__bar--${values[i] < 0 ? 'down' : 'up'}`}
              style={{
                left: i * column + column * 0.2, top: valueSpace + bar.top, width: column * 0.6, height: bar.height, borderRadius: column * 0.08, backgroundColor: color,
              }}
            />
          );
        })}
        {showValues && shapes.map((bar, i) => {
          const top = valueSpace + bar.top;
          return label(`v${i}`, i * column + column / 2, values[i] >= 0 ? top - size * 1.35 : top + bar.height + 2, num(values[i], lng), LOOK.fg);
        })}
        {months((i) => i * column + column / 2)}
      </>
    );
  } else {
    const side = width / 24;
    const pts = points(values, width - side * 2, zone, size * 0.4).map((p) => [p[0] + side, p[1] + valueSpace]);
    const last = pts[pts.length - 1];
    const dot = Math.max(5, short * 0.018);
    drawing = (
      <>
        <svg className="chart__line" viewBox={`0 0 ${width} ${height}`} width={width} height={height} aria-hidden="true">
          <path d={areaPath(pts, valueSpace + zone)} fill={LOOK.accent} opacity="0.16" />
          <path d={linePath(pts)} fill="none" stroke={LOOK.accent} strokeWidth={Math.max(2, short * 0.007)} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        <div
          className="chart__dot"
          style={{
            left: last[0] - dot / 2, top: last[1] - dot / 2, width: dot, height: dot, backgroundColor: LOOK.fg,
          }}
        />
        {showValues && data.map((h, i) => (
          i === 0 || i === data.length - 1 || (width > 600 && values[i - 1] !== values[i])
            ? label(`v${i}`, pts[i][0], pts[i][1] - size * 1.7, num(values[i], lng), LOOK.fg)
            : null
        ))}
        {months((i) => pts[i][0])}
      </>
    );
  }

  return (
    <div
      className="chart enter enter--3"
      style={{
        left: box.x, top: box.y, width: box.w, height: box.h,
      }}
    >
      {headSize > 0 && <div className="chart__head" style={{ fontSize: headSize, marginBottom: headSize * 0.4, color: LOOK.sub }}>{head}</div>}
      <div className="chart__plot" style={{ width, height }}>{drawing}</div>
    </div>
  );
}

export default Chart;
