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

function stacked(w, h, markShare, withHistory) {
  const p = w * 0.08;
  const mark = Math.min(w * markShare, h * 0.22);
  return {
    mark: box((w - mark) / 2, h * 0.05, mark, mark),
    title: box(p, h * 0.06 + mark, w - p * 2, h * 0.08),
    chip: box(p, h * 0.145 + mark, w - p * 2, h * 0.03),
    fact: box(p, h * 0.2 + mark, w - p * 2, h * 0.2),
    detail: box(p, h * 0.42 + mark, w - p * 2, h * 0.13),
    history: withHistory ? box(p, h * 0.82, w - p * 2, h * 0.09) : null,
    source: box(p, h * 0.92, w - p * 2, h * 0.02),
    bar: box(p, h * 0.955, w - p * 2, h * 0.008),
  };
}

const LAYOUTS = {
  strip(w, h) {
    const p = h * 0.14;
    const mark = h - p * 2;
    const tw = Math.min(w * 0.16, h * 3.2);
    return {
      mark: box(p, p, mark, mark),
      title: box(p * 2 + mark, p, tw, mark),
      chip: null,
      fact: box(p * 4 + mark + tw, h * 0.08, w - (p * 5 + mark + tw), h * 0.82),
      detail: null,
      history: null,
      source: null,
      bar: box(0, h * 0.94, w, h * 0.06),
    };
  },
  wide(w, h) {
    const p = h * 0.08;
    const lw = w * 0.3;
    const rx = lw + p;
    return {
      mark: box(p, p, lw - p, h * 0.46),
      title: box(p, h * 0.58, lw - p, h * 0.15),
      chip: box(p, h * 0.75, lw - p, h * 0.07),
      fact: box(rx, p, w - rx - p, h * 0.34),
      detail: box(rx, h * 0.45, w - rx - p, h * 0.16),
      history: box(rx, h * 0.64, w - rx - p, h * 0.24),
      source: box(p, h * 0.87, lw - p, h * 0.05),
      bar: box(rx, h * 0.92, w - rx - p, h * 0.018),
    };
  },
  land(w, h) {
    const p = Math.min(w, h) * 0.07;
    const mark = h * 0.19;
    return {
      mark: box(p, p, mark, mark),
      title: box(p * 1.5 + mark, p, w - p * 2.5 - mark, mark * 0.62),
      chip: box(p * 1.5 + mark, p + mark * 0.66, w - p * 2.5 - mark, mark * 0.3),
      fact: box(p, h * 0.32, w - p * 2, h * 0.24),
      detail: box(p, h * 0.57, w - p * 2, h * 0.13),
      history: box(p, h * 0.72, w * 0.62, h * 0.17),
      source: box(w * 0.7, h * 0.85, w * 0.3 - p, h * 0.04),
      bar: box(p, h * 0.92, w - p * 2, h * 0.014),
    };
  },
  tall: (w, h) => stacked(w, h, 0.42, true),
  column: (w, h) => stacked(w, h, 0.7, false),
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

/** The font sizes of one month's flag on a stage. */
export function typeOf(stage, {
  title, chip, name, detail,
}) {
  const { kind, width, height } = stage;
  const short = Math.min(width, height);
  const pick = (values) => (kind in values ? values[kind] : values.other);
  const nameSize = fitFont(name, stage.fact.w, stage.fact.h, pick({
    strip: height * 0.4, column: width * 0.14, wide: height * 0.18, other: short * 0.11,
  }));
  return {
    title: fitFont(title, stage.title.w * (kind === 'strip' ? 0.98 : 1), stage.title.h, pick({
      strip: height * 0.36, column: width * 0.17, wide: height * 0.13, other: short * 0.11,
    }), 0.6),
    chip: stage.chip ? fitFont(chip, stage.chip.w, stage.chip.h, Math.min(stage.chip.h * 0.7, short * pick({ column: 0.08, wide: 0.055, other: 0.035 })), 0.8) : 0,
    name: nameSize,
    detail: stage.detail ? fitFont(detail, stage.detail.w, stage.detail.h, Math.min(nameSize * 0.7, short * pick({ column: 0.095, wide: 0.075, other: 0.05 })), 0.55) : 0,
  };
}
