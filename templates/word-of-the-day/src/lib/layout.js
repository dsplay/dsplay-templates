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

function stacked(w, h, markShare) {
  const p = w * 0.08;
  const mark = Math.min(w * markShare, h * 0.16);
  const cw = w - p * 2;
  const y = h * 0.19 + mark;
  const room = h * 0.95 - y - h * 0.2;
  const exampleY = y + h * 0.2 + room * 0.52;
  return {
    mark: box((w - mark) / 2, h * 0.035, mark, mark),
    title: box(p, h * 0.045 + mark, cw, h * 0.075),
    chip: box(p, h * 0.125 + mark, cw, h * 0.028),
    word: box(p, y, cw, h * 0.13),
    meta: box(p, y + h * 0.14, cw, h * 0.05),
    meaning: box(p, y + h * 0.2, cw, room * 0.49),
    example: box(p, exampleY, cw, h * 0.93 - exampleY),
    bar: box(p, h * 0.955, cw, h * 0.008),
  };
}

const LAYOUTS = {
  // a strip says "word = meaning" in one box
  strip(w, h) {
    const p = h * 0.14;
    const mark = h - p * 2;
    const tw = Math.min(w * 0.17, h * 3.4);
    const x = p * 4 + mark + tw;
    return {
      mark: box(p, p, mark, mark),
      title: box(p * 2 + mark, p, tw, mark),
      chip: null,
      word: box(x, h * 0.06, w - x - p, h * 0.84),
      meta: null,
      meaning: null,
      example: null,
      bar: box(0, h * 0.94, w, h * 0.06),
    };
  },
  wide(w, h) {
    const p = h * 0.08;
    const lw = w * 0.27;
    const rx = lw + p;
    const rw = w - rx - p;
    const mark = Math.min(h * 0.42, lw - p);
    return {
      mark: box(p + (lw - p - mark) / 2, p, mark, mark),
      title: box(p, h * 0.54, lw - p, h * 0.17),
      chip: box(p, h * 0.73, lw - p, h * 0.07),
      word: box(rx, p, rw, h * 0.3),
      meta: box(rx, h * 0.39, rw, h * 0.075),
      meaning: box(rx, h * 0.49, rw, h * 0.2),
      example: box(rx, h * 0.7, rw, h * 0.2),
      bar: box(rx, h * 0.93, rw, h * 0.016),
    };
  },
  land(w, h) {
    const p = Math.min(w, h) * 0.07;
    const mark = h * 0.15;
    const cw = w - p * 2;
    return {
      mark: box(p, p, mark, mark),
      title: box(p * 1.5 + mark, p, w - p * 2.5 - mark, mark * 0.62),
      chip: box(p * 1.5 + mark, p + mark * 0.66, w - p * 2.5 - mark, mark * 0.3),
      word: box(p, h * 0.27, cw, h * 0.2),
      meta: box(p, h * 0.48, cw, h * 0.055),
      meaning: box(p, h * 0.55, cw, h * 0.16),
      example: box(p, h * 0.73, cw, h * 0.15),
      bar: box(p, h * 0.92, cw, h * 0.014),
    };
  },
  tall: (w, h) => stacked(w, h, 0.3),
  column: (w, h) => stacked(w, h, 0.56),
};

/** The stage to draw on: the window itself, or the window turned on its side for a very narrow column. */
export function stageOf(w, h) {
  const rotated = kindOf(w, h) === 'column' && w < ROTATE_BELOW_PX;
  const width = rotated ? h : w;
  const height = rotated ? w : h;
  const kind = kindOf(width, height);
  return {
    rotated, kind, width, height, ...LAYOUTS[kind](width, height),
  };
}

export const LINE_HEIGHT = 1.22;

/** Japanese and Chinese characters and their punctuation: as wide as the font size, and a line may break after any of them. */
const WIDE = '\\u3000-\\u30ff\\u3400-\\u9fff\\uf900-\\ufaff\\uff00-\\uffef';
const PIECES = new RegExp(`[${WIDE}]|[^\\s${WIDE}]+|\\s+`, 'g');
const IS_WIDE = new RegExp(`^[${WIDE}]$`);

/** The largest font size at which `text` wraps inside a box. */
export function fitFont(text, width, height, max, charWidth = 0.57) {
  const pieces = text.match(PIECES) || [];
  let size = Math.min(max, height / LINE_HEIGHT);
  for (; size > 6; size -= 0.5) {
    const cw = size * charWidth;
    let lines = 1;
    let current = 0;
    let space = 0;
    let fits = true;
    for (let i = 0; i < pieces.length; i += 1) {
      if (/^\s/.test(pieces[i])) {
        space = cw;
      } else {
        const length = IS_WIDE.test(pieces[i]) ? size * 1.05 : pieces[i].length * cw;
        if (length > width) {
          fits = false;
          break;
        }
        if (current && current + space + length > width) {
          lines += 1;
          current = length;
        } else {
          current += space + length;
        }
        space = 0;
      }
    }
    if (fits && lines * size * LINE_HEIGHT <= height) break;
  }
  return Math.floor(size * 2) / 2;
}

/** The text and font sizes of one word on a stage. */
export function typeOf(stage, {
  title, chip, day,
}) {
  const { kind, width, height } = stage;
  const short = Math.min(width, height);
  const pick = (values) => (kind in values ? values[kind] : values.other);
  const strip = kind === 'strip';
  const headline = strip ? `${day.word} = ${day.meaning}` : day.word;
  const meta = [day.pron, day.cls].filter(Boolean).join(' · ');
  const fit = (value, area, max, share = 1, charWidth) => fitFont(value || ' ', area.w, area.h * share, max, charWidth);
  const word = fit(headline, stage.word, pick({
    strip: height * 0.4, column: width * 0.2, wide: height * 0.19, other: short * 0.17,
  }), 1, 0.6);
  const meaning = strip ? 0 : fit(day.meaning, stage.meaning, pick({
    column: width * 0.11, wide: height * 0.085, other: short * 0.06,
  }));
  const example = strip ? 0 : fit(day.example, stage.example, meaning * 0.92, day.translation ? 0.6 : 1);
  return {
    headline,
    meta: strip ? '' : meta,
    word,
    metaSize: strip ? 0 : fit(meta, stage.meta, meaning * 0.85),
    meaning,
    example,
    translation: strip || !day.translation ? 0 : fit(day.translation, stage.example, example * 0.82, 0.36),
    title: fitFont(title, stage.title.w * (strip ? 0.98 : 1), stage.title.h, pick({
      strip: height * 0.36, column: width * 0.17, wide: height * 0.13, other: short * 0.11,
    }), 0.6),
    chip: stage.chip ? fitFont(chip || ' ', stage.chip.w, stage.chip.h, Math.min(stage.chip.h * 0.7, short * pick({ column: 0.08, wide: 0.055, other: 0.035 })), 0.8) : 0,
  };
}
