// Where everything goes, from the window's size. The layout is chosen by the proportions, never by shrinking one design (the reference sizes are in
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

export const box = (x, y, w, h) => ({
  x, y, w, h,
});

function rects(kind, w, h) {
  const m = Math.min(w, h);
  if (kind === 'strip') {
    const p = h * 0.14;
    const icon = h - p * 2;
    const tw = Math.min(w * 0.17, h * 3.2);
    return {
      icon: box(p, p, icon, icon), title: box(p * 2 + icon, p, tw, icon), chip: null, body: box(p * 4 + icon + tw, h * 0.08, w - (p * 5 + icon + tw), h * 0.82), bar: box(0, h * 0.94, w, h * 0.06),
    };
  }
  if (kind === 'wide') {
    const p = h * 0.08;
    const lw = w * 0.26;
    const rx = lw + p;
    return {
      icon: box(p, p, lw - p, h * 0.38), title: box(p, h * 0.5, lw - p, h * 0.24), chip: box(p, h * 0.78, lw - p, h * 0.08), body: box(rx, p, w - rx - p, h * 0.8), bar: box(rx, h * 0.92, w - rx - p, h * 0.018),
    };
  }
  if (kind === 'land') {
    const p = m * 0.07;
    const icon = h * 0.15;
    return {
      icon: box(p, p, icon, icon), title: box(p * 1.5 + icon, p, w - p * 2.5 - icon, icon * 0.62), chip: box(p * 1.5 + icon, p + icon * 0.68, w - p * 2.5 - icon, icon * 0.3), body: box(p, h * 0.29, w - p * 2, h * 0.58), bar: box(p, h * 0.93, w - p * 2, h * 0.012),
    };
  }
  const p = w * 0.08;
  const icon = Math.min(w * (kind === 'column' ? 0.55 : 0.26), h * 0.13);
  return {
    icon: box((w - icon) / 2, h * 0.035, icon, icon), title: box(p, h * 0.04 + icon, w - p * 2, h * 0.08), chip: box(p, h * 0.125 + icon, w - p * 2, h * 0.028), body: box(p, h * 0.18 + icon, w - p * 2, h * 0.75 - icon), bar: box(p, h * 0.955, w - p * 2, h * 0.008),
  };
}

/** The stage to draw on: the window itself, or the window turned on its side for a very narrow column. */
export function stageOf(w, h) {
  const rotated = kindOf(w, h) === 'column' && w < ROTATE_BELOW_PX;
  const width = rotated ? h : w;
  const height = rotated ? w : h;
  const kind = kindOf(width, height);
  return {
    rotated, kind, width, height, ...rects(kind, width, height),
  };
}

export const LINE_HEIGHT = 1.25;

/** Japanese and Chinese characters and their punctuation: as wide as the font size, and a line may break after any of them. */
const WIDE = '\\u3000-\\u30ff\\u3400-\\u9fff\\uf900-\\ufaff\\uff00-\\uffef';
const PIECES = new RegExp(`[${WIDE}]|[^\\s${WIDE}]+|\\s+`, 'g');
const IS_WIDE = new RegExp(`^[${WIDE}]$`);

/** How many lines `text` takes at a font size; a word wider than the box gives `Infinity`. */
export function linesOf(text, width, size, charWidth = 0.57) {
  const pieces = String(text).match(PIECES) || [];
  const cw = size * charWidth;
  let lines = 1;
  let current = 0;
  let space = 0;
  for (let i = 0; i < pieces.length; i += 1) {
    if (/^\s/.test(pieces[i])) {
      space = cw;
    } else {
      const length = IS_WIDE.test(pieces[i]) ? size * 1.05 : pieces[i].length * cw;
      if (length > width) return Infinity;
      if (current && current + space + length > width) {
        lines += 1;
        current = length;
      } else {
        current += space + length;
      }
      space = 0;
    }
  }
  return lines;
}

/** The largest font size (at most `max`) at which the texts, one under the other with `gap` font sizes between them, fit a box. */
export function fitAll(texts, width, height, max, charWidth, gap = 0.35) {
  let size = Math.min(max, height / LINE_HEIGHT);
  for (; size > 6; size -= 0.5) {
    const lines = texts.reduce((sum, text) => sum + linesOf(text, width, size, charWidth), 0);
    if (lines * size * LINE_HEIGHT + (texts.length - 1) * size * gap <= height) break;
  }
  return Math.floor(size * 2) / 2;
}

export const fitFont = (text, width, height, max, charWidth) => fitAll([text || ' '], width, height, max, charWidth);

/** The largest size the content under the heading may take. */
export function bodyMaxOf({ kind, width, height }) {
  if (kind === 'strip') return height * 0.36;
  if (kind === 'column') return width * 0.13;
  if (kind === 'wide') return height * 0.15;
  return Math.min(width, height) * 0.09;
}

/** The font sizes of the title and of the line under it. */
export function headingOf(stage, title, chip) {
  const { kind, width, height } = stage;
  const short = Math.min(width, height);
  const pick = (values) => (kind in values ? values[kind] : values.other);
  return {
    title: kind === 'strip'
      ? Math.min(height * 0.34, stage.title.w / (title.length * 0.7))
      : fitFont(title, stage.title.w, stage.title.h, pick({ column: width * 0.15, wide: height * 0.12, other: short * 0.09 }), 0.7),
    chip: stage.chip && chip
      ? Math.min(stage.chip.h * 0.72, short * pick({ column: 0.075, wide: 0.05, other: 0.032 }), stage.chip.w / (chip.length * 0.75))
      : 0,
  };
}
