// Where everything goes, from the window's size. The layout is chosen by the proportions, never by shrinking one design (docs: the reference sizes in
// the root AGENTS.md). All numbers are screen px.

/** A column narrower than this cannot be read stacked: it is drawn as a horizontal strip turned on its side. */
export const ROTATE_BELOW_PX = 200;

export function kindOf(w, h) {
  const r = w / h;
  if (r >= 5) return 'strip';
  if (r >= 1.9) return 'wide';
  if (r >= 1.15) return 'land';
  if (r >= 0.35) return 'tall';
  return 'column';
}

const box = (x, y, w, h) => ({
  x, y, w, h,
});

function boxes(w, h, kind) {
  const short = Math.min(w, h);
  if (kind === 'strip') {
    const p = h * 0.1;
    const s = h - p * 2;
    const title = Math.min(w * 0.18, h * 3.4);
    const next = w / h >= 11 ? Math.min(w * 0.36, h * 8) : 0;
    const from = p * 3 + s + title;
    return {
      moon: box(p, p, s, s),
      title: box(p * 2 + s, p, title, s),
      name: box(from, h * 0.1, w - from - next - p * 2, h * 0.76),
      next: next ? box(w - next - p, h * 0.06, next, h * 0.84) : null,
      bar: box(0, h * 0.94, w, h * 0.06),
    };
  }
  if (kind === 'wide') {
    const p = h * 0.08;
    const s = h * 0.78;
    const x = p * 2 + s;
    const rest = w - x - p;
    return {
      moon: box(p, h * 0.1, s, s),
      title: box(x, p, rest, h * 0.13),
      date: box(x, h * 0.22, rest, h * 0.07),
      name: box(x, h * 0.32, rest, h * 0.2),
      detail: box(x, h * 0.53, rest, h * 0.1),
      next: box(x, h * 0.66, rest, h * 0.23),
      bar: box(x, h * 0.92, rest, h * 0.018),
    };
  }
  if (kind === 'land') {
    const p = short * 0.07;
    const s = Math.min(h * 0.56, w * 0.4);
    const x = p * 2 + s;
    const rest = w - x - p;
    return {
      moon: box(p, h * 0.11, s, s),
      title: box(x, h * 0.14, rest, h * 0.1),
      date: box(x, h * 0.25, rest, h * 0.05),
      name: box(x, h * 0.33, rest, h * 0.22),
      detail: box(x, h * 0.56, rest, h * 0.08),
      next: box(p, h * 0.71, w - p * 2, h * 0.19),
      bar: box(p, h * 0.93, w - p * 2, h * 0.012),
    };
  }
  const column = kind === 'column';
  const p = w * 0.08;
  const s = Math.min(w * (column ? 0.86 : 0.66), h * 0.34);
  const top = h * 0.14;
  const after = top + s;
  const full = w - p * 2;
  return {
    moon: box((w - s) / 2, top, s, s),
    title: box(p, h * 0.03, full, h * 0.065),
    date: box(p, h * 0.095, full, h * 0.028),
    name: box(p, after + h * 0.03, full, h * 0.12),
    detail: box(p, after + h * 0.16, full, h * 0.05),
    next: column ? box(p, after + h * 0.22, full, h * 0.93 - (after + h * 0.22)) : box(p, h * 0.77, full, h * 0.16),
    bar: box(p, h * 0.96, full, h * 0.008),
  };
}

/** The stage to draw on (the window, or the window turned on its side for a very narrow column) and its boxes. */
export function stageOf(w, h) {
  const rotated = kindOf(w, h) === 'column' && w < ROTATE_BELOW_PX;
  const width = rotated ? h : w;
  const height = rotated ? w : h;
  const kind = kindOf(width, height);
  return {
    rotated, kind, width, height, ...boxes(width, height, kind),
  };
}

export const LINE_HEIGHT = 1.22;

/** The largest font size at which `text` wraps inside a box. */
export function fitFont(text, width, height, max, charWidth = 0.57) {
  const words = text.split(' ');
  let size = Math.min(max, height / LINE_HEIGHT);
  for (; size > 6; size -= 0.5) {
    const cw = size * charWidth;
    let lines = 1;
    let current = 0;
    let fits = true;
    for (let i = 0; i < words.length; i += 1) {
      const length = words[i].length * cw;
      if (length > width) {
        fits = false;
        break;
      }
      if (current && current + cw + length > width) {
        lines += 1;
        current = length;
      } else {
        current += (current ? cw : 0) + length;
      }
    }
    if (fits && lines * size * LINE_HEIGHT <= height) break;
  }
  return Math.floor(size * 2) / 2;
}

/** The largest size up to `max` at which `text` stays on one line of `width`. */
export const oneLine = (text, width, max, charWidth = 0.6) => Math.min(max, width / (text.length * charWidth));
