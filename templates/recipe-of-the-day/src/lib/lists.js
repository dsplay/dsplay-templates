import {
  box, fitAll, LINE_HEIGHT, linesOf,
} from './layout';

const GAP = 0.22;
const CHAR = 0.6;

/**
 * A titled list inside `area`: where the heading and each line go, and the font size they all share. A wide panel sets a long list in two
 * columns, so the letters stay readable.
 */
export default function listOf(area, heading, items, max, short) {
  const pad = Math.min(area.w * 0.06, area.h * 0.08, short * 0.03);
  const x = area.x + pad;
  const width = area.w - pad * 2;
  const headHeight = Math.min(area.h * 0.13, short * 0.06);
  const top = area.y + pad + headHeight + pad * 0.4;
  const space = area.y + area.h - pad - top;
  const columnGap = width * 0.04;
  const layoutOf = (columns) => {
    const per = Math.ceil(items.length / columns);
    const columnWidth = (width - columnGap * (columns - 1)) / columns;
    const groups = Array.from({ length: columns }, (_, c) => items.slice(c * per, (c + 1) * per));
    return {
      columns, columnWidth, groups, size: Math.min(...groups.map((group) => fitAll(group, columnWidth, space, max, CHAR, GAP))),
    };
  };
  // two columns only when that makes the letters bigger: a long list on a wide, low panel
  const one = layoutOf(1);
  const two = items.length >= 5 ? layoutOf(2) : one;
  const {
    columns, columnWidth, groups, size,
  } = two.size > one.size ? two : one;
  const lines = [];
  groups.forEach((group, c) => {
    let y = top;
    group.forEach((text) => {
      const count = linesOf(text, columnWidth, size, CHAR);
      const height = (Number.isFinite(count) ? count : 1) * size * LINE_HEIGHT;
      lines.push({ text, area: box(x + c * (columnWidth + columnGap), y, columnWidth, height) });
      y += height + size * GAP;
    });
  });
  return {
    area, size, lines, columns, heading: { text: heading, area: box(x, area.y + pad, width, headHeight), size: Math.min(headHeight * 0.7, width / (heading.length * 0.78)) },
  };
}
