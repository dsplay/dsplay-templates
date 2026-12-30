// Where everything goes, from the window's size. The layout is chosen by the proportions, never by shrinking one design (docs: the reference sizes in
// the root AGENTS.md). All numbers are screen px.

/** A column narrower than this cannot be read stacked: it is drawn as a horizontal strip turned on its side. */
export const ROTATE_BELOW_PX = 200;

export function kindOf(w, h) {
  const r = w / h;
  if (r >= 5) return 'strip';
  if (r >= 1.9) return 'wide';
  if (r >= 1.15) return 'land';
  if (r >= 0.8) return 'square';
  if (r >= 0.35) return 'tall';
  return 'column';
}

const box = (x, y, w, h) => ({
  x, y, w, h,
});

/** `count` cards (2 to 4): in a row on wide screens, stacked on tall ones; four on a square are two by two. */
function cards(w, h, kind, count) {
  const short = Math.min(w, h);
  const grid = (x, y, bw, bh, cols, rows, gap) => Array.from({ length: count }, (_, i) => box(
    x + (i % cols) * ((bw + gap) / cols),
    y + Math.floor(i / cols) * ((bh + gap) / rows),
    (bw - gap * (cols - 1)) / cols,
    (bh - gap * (rows - 1)) / rows,
  ));
  if (kind === 'strip') {
    const tw = Math.min(w * 0.2, h * 4);
    return {
      title: box(h * 0.2, 0, tw, h * 0.94),
      cards: grid(tw + h * 0.3, h * 0.04, w - tw - h * 0.4, h * 0.88, count, 1, h * 0.1),
      bar: box(0, h * 0.95, w, h * 0.05),
    };
  }
  const p = short * 0.06;
  const gap = short * 0.025;
  if (kind === 'wide') {
    const lw = w * 0.24;
    return {
      title: box(p, p, lw - p, h * 0.55),
      source: box(p, h * 0.82, lw - p, h * 0.07),
      cards: grid(lw + p, p, w - lw - p * 2, h - p * 2.2, count, 1, gap),
      bar: box(p, h * 0.94, w - p * 2, h * 0.015),
    };
  }
  const bottom = { source: box(p, h * 0.9, w - p * 2, h * 0.035), bar: box(p, h * 0.95, w - p * 2, h * 0.012) };
  if (kind === 'land') {
    return { title: box(p, p, w - p * 2, h * 0.12), cards: grid(p, h * 0.23, w - p * 2, h * 0.63, count, 1, gap), ...bottom };
  }
  if (kind === 'square') {
    const four = count === 4;
    return { title: box(p, p, w - p * 2, h * 0.11), cards: grid(p, h * 0.2, w - p * 2, h * 0.68, four ? 2 : 1, four ? 2 : count, gap), ...bottom };
  }
  const q = w * 0.07;
  return {
    title: box(q, h * 0.03, w - q * 2, h * 0.1),
    cards: grid(q, h * 0.15, w - q * 2, h * 0.76, 1, count, kind === 'column' ? h * 0.012 : gap),
    source: box(q, h * 0.925, w - q * 2, h * 0.022),
    bar: box(q, h * 0.96, w - q * 2, h * 0.008),
  };
}

/** One indicator: its name, the number and the chart. */
function single(w, h, kind) {
  if (kind === 'strip') {
    const tw = Math.min(w * 0.22, h * 4.6);
    const vw = Math.min(w * 0.2, h * 3.4);
    return {
      title: box(h * 0.2, 0, tw, h * 0.94),
      value: box(tw + h * 0.3, 0, vw, h * 0.94),
      chart: box(tw + vw + h * 0.6, h * 0.06, w - tw - vw - h * 0.8, h * 0.82),
      bar: box(0, h * 0.95, w, h * 0.05),
    };
  }
  const p = Math.min(w, h) * 0.07;
  if (kind === 'wide') {
    const lw = w * 0.36;
    return {
      title: box(p, p, lw - p, h * 0.2),
      value: box(p, h * 0.3, lw - p, h * 0.46),
      source: box(p, h * 0.82, lw - p, h * 0.07),
      chart: box(lw + p, p, w - lw - p * 2, h - p * 2.2),
      bar: box(p, h * 0.94, w - p * 2, h * 0.015),
    };
  }
  if (kind === 'land' || kind === 'square') {
    return {
      title: box(p, p, w - p * 2, h * 0.11),
      value: box(p, h * 0.2, w - p * 2, h * 0.25),
      chart: box(p, h * 0.48, w - p * 2, h * 0.39),
      source: box(p, h * 0.9, w - p * 2, h * 0.035),
      bar: box(p, h * 0.95, w - p * 2, h * 0.012),
    };
  }
  const q = w * 0.07;
  return {
    title: box(q, h * 0.05, w - q * 2, h * 0.1),
    value: box(q, h * 0.18, w - q * 2, h * 0.24),
    chart: box(q, h * 0.47, w - q * 2, h * 0.42),
    source: box(q, h * 0.925, w - q * 2, h * 0.022),
    bar: box(q, h * 0.96, w - q * 2, h * 0.008),
  };
}

/** The stage to draw on (the window, or the window turned on its side for a very narrow column) and the boxes of `count` indicators. */
export function stageOf(w, h, count) {
  const rotated = kindOf(w, h) === 'column' && w < ROTATE_BELOW_PX;
  const width = rotated ? h : w;
  const height = rotated ? w : h;
  const kind = kindOf(width, height);
  return {
    rotated, kind, width, height, ...(count === 1 ? single(width, height, kind) : cards(width, height, kind, count)),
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
