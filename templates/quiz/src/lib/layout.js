// Where everything goes, from the window's size. The layout is chosen by the proportions, never by shrinking one design (docs: the reference sizes in
// the root AGENTS.md). All numbers are screen px.

/** A column this narrow cannot be read stacked: it is drawn as a horizontal strip turned 90 degrees. */
export const ROTATE_BELOW = 0.05;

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
const four = (fn) => [0, 1, 2, 3].map(fn);

const LAYOUTS = {
  strip(w, h) {
    const p = h * 0.08;
    const qw = w * 0.4;
    const ox = qw + p;
    const ow = (w - ox - p) / 4;
    const q = box(p * 2, p, qw - p * 3, h - p * 2 - h * 0.06);
    return {
      chip: null, q, explanation: q, bar: box(0, h - h * 0.06, w, h * 0.06), options: four((i) => box(ox + i * ow + p / 2, p, ow - p, h - p * 2 - h * 0.06)),
    };
  },
  wide(w, h) {
    const p = h * 0.06;
    const lw = w * 0.46;
    const rx = lw + p;
    const oh = (h - p * 2 - p * 1.8) / 4;
    return {
      chip: box(p, p, lw - p, h * 0.08),
      q: box(p, p + h * 0.11, lw - p, h * 0.48),
      explanation: box(p, h * 0.69, lw - p, h * 0.22),
      bar: box(p, h - p * 0.9, lw - p, p * 0.35),
      options: four((i) => box(rx, p + i * (oh + p * 0.6), w - rx - p, oh)),
    };
  },
  land(w, h) {
    const p = Math.min(w, h) * 0.05;
    const ow = (w - p * 3) / 2;
    const oh = h * 0.16;
    return {
      chip: box(p, p, w - p * 2, h * 0.07),
      q: box(p, p + h * 0.09, w - p * 2, h * 0.27),
      bar: box(p, h * 0.425, w - p * 2, h * 0.012),
      options: four((i) => box(p + (i % 2) * (ow + p), h * 0.46 + Math.floor(i / 2) * (oh + p * 0.6), ow, oh)),
      explanation: box(p, h * 0.84, w - p * 2, h * 0.12),
    };
  },
  tall(w, h) {
    const p = Math.min(w, h) * 0.06;
    const oh = h * 0.098;
    return {
      chip: box(p, p, w - p * 2, h * 0.045),
      q: box(p, p + h * 0.065, w - p * 2, h * 0.23),
      bar: box(p, h * 0.365, w - p * 2, h * 0.007),
      options: four((i) => box(p, h * 0.4 + i * (oh + h * 0.014), w - p * 2, oh)),
      explanation: box(p, h * 0.855, w - p * 2, h * 0.115),
    };
  },
  column(w, h) {
    const p = w * 0.07;
    const oh = h * 0.11;
    return {
      chip: null,
      q: box(p, p * 2, w - p * 2, h * 0.28),
      bar: box(p, h * 0.318, w - p * 2, h * 0.005),
      options: four((i) => box(p, h * 0.34 + i * (oh + h * 0.012), w - p * 2, oh)),
      explanation: box(p, h * 0.85, w - p * 2, h * 0.135),
    };
  },
};

/** The stage to draw on: the window itself, or the window turned on its side for a very narrow column. */
export function stageOf(w, h) {
  const rotated = w / h < ROTATE_BELOW;
  const width = rotated ? h : w;
  const height = rotated ? w : h;
  const kind = kindOf(width, height);
  return {
    rotated, kind, width, height, ...LAYOUTS[kind](width, height),
  };
}

/** The largest font size at which `text` wraps inside a box. */
export function fitFont(text, width, height, max, charWidth = 0.56) {
  const words = text.split(' ');
  let size = Math.min(max, height / 1.2);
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
    if (fits && lines * size * 1.2 <= height) break;
  }
  return Math.floor(size * 2) / 2;
}

/** The font sizes and inner measures of one question on a stage: the four options share one size, the longest decides. */
export function typeOf(stage, question) {
  const { kind, width, height } = stage;
  const short = Math.min(width, height);
  const strip = kind === 'strip';
  const column = kind === 'column';
  const option = stage.options[0];
  const padding = Math.max(2, Math.min(option.h * 0.12, option.w * 0.06));
  const badge = Math.min(option.h * 0.62, option.w * 0.16);
  const showBadge = !column && badge >= 14;
  const labelWidth = option.w - padding * 2 - (showBadge ? badge + padding : 0) - 4;
  const pick = (ifStrip, ifColumn, otherwise) => {
    if (strip) return ifStrip;
    return column ? ifColumn : otherwise;
  };
  const optionMax = pick(height * 0.34, width * 0.15, short * 0.055);
  return {
    padding,
    badge,
    showBadge,
    labelWidth,
    question: fitFont(question.question, stage.q.w, stage.q.h, pick(height * 0.36, width * 0.17, short * 0.085)),
    option: Math.min(...question.options.map((text) => fitFont(text, labelWidth, option.h - (strip ? 4 : padding * 2), optionMax))),
    explanation: fitFont(question.explanation || ' ', stage.explanation.w, stage.explanation.h, pick(height * 0.3, width * 0.14, short * 0.042), 0.55),
  };
}
