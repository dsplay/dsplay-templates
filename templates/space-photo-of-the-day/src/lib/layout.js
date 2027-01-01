// Where everything goes, from the window's size and the style's arrangement (`mode`). All numbers are screen px (the reference sizes are in the root
// AGENTS.md).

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

function rects(kind, w, h, mode) {
  const m = Math.min(w, h);
  const bar = box(0, h - Math.max(3, h * 0.012), w, Math.max(3, h * 0.012));
  if (kind === 'strip') {
    const p = h * 0.1;
    const pw = (h - p * 2) * 1.35;
    const x = p * 3 + pw;
    const cw = Math.min(w * 0.24, h * 3.4);
    return {
      bar, side: false, full: false, picture: box(p, p, pw, h - p * 2), text: box(x, h * 0.04, w - x - cw - p * 3, h * 0.86), credit: box(w - cw - p * 2, h * 0.04, cw, h * 0.86),
    };
  }
  const pad = m * 0.055;
  const side = (kind === 'land' || kind === 'wide') && (mode === 'side' || mode === 'mirror' || mode === 'orbit');
  const full = mode === 'full';
  let picture;
  let text;
  if (full) {
    picture = box(0, 0, w, h);
    const th = h * ({ wide: 0.52, land: 0.38 }[kind] || 0.34);
    text = box(pad, h - th - pad * 0.6, w - pad * 2, th);
  } else if (side) {
    const tw = w * (kind === 'wide' ? 0.36 : 0.38);
    const right = mode !== 'mirror';
    picture = box(right ? pad : pad * 2 + tw, pad, w - tw - pad * 3, h - pad * 2.2);
    text = box(right ? w - tw - pad : pad, pad, tw, h - pad * 2.2);
  } else {
    const th = h * ({ wide: 0.38, land: 0.3 }[kind] || 0.33);
    picture = box(pad, pad, w - pad * 2, h - th - pad * 2.4);
    text = box(pad, h - th - pad * 0.8, w - pad * 2, th);
  }
  return {
    bar, side, full, picture, text, credit: null,
  };
}

/** The stage to draw on: the window itself, or the window turned on its side for a very narrow column. */
export function stageOf(w, h, mode) {
  const rotated = kindOf(w, h) === 'column' && w < ROTATE_BELOW_PX;
  const width = rotated ? h : w;
  const height = rotated ? w : h;
  const kind = kindOf(width, height);
  return {
    rotated, kind, width, height, ...rects(kind, width, height, mode),
  };
}

/** The heading (icon and title) and the body under it and above the credit, inside the text box. */
export function headingOf(stage, title) {
  const {
    text, side, full, width, height,
  } = stage;
  const m = Math.min(width, height);
  const center = !side && !full;
  const headH = text.h * (side ? 0.1 : 0.17);
  const icon = Math.min(headH, m * 0.065);
  const size = Math.max(9, Math.min(headH * 0.6, m * 0.034, (text.w - icon * 1.5) / (title.length * 0.78)));
  const headW = Math.min(text.w - icon * 1.5, size * title.length * 0.78);
  const x = center ? text.x + (text.w - icon * 1.4 - headW) / 2 : text.x;
  const creditH = text.h * (side ? 0.09 : 0.13);
  return {
    center,
    size,
    icon: box(x, text.y + (headH - icon) / 2, icon, icon),
    title: box(x + icon * 1.4, text.y, headW, headH),
    body: box(text.x, text.y + headH + text.h * 0.03, text.w, text.h - headH - creditH - text.h * 0.06),
    credit: box(text.x, text.y + text.h - creditH, text.w, creditH),
    creditSize: Math.max(9, Math.min(creditH * 0.55, m * 0.022)),
  };
}

/** How much of a picture `cover` would cut away in a box, 0 to 1. */
export const cutBy = (ratio, w, h) => 1 - Math.min(ratio, w / h) / Math.max(ratio, w / h);

/** The largest rectangle of a ratio centered in a box. */
export function contain(ratio, b) {
  const w = Math.min(b.w, b.h * ratio);
  const h = w / ratio;
  return box(b.x + (b.w - w) / 2, b.y + (b.h - h) / 2, w, h);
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

