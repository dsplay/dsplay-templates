// Font size (rem) that makes `text` fit a box without measuring the DOM: per-character width estimates for Roboto
// (Oswald is narrower: pass `condensed`). A little pessimistic on purpose; what still does not fit is cut with an
// ellipsis by -webkit-line-clamp, using the number of lines this file computes.

const NARROW = /[il.,:;'|!()/ [\]]/;
const WIDE = /[mwMW@%]/;
const CAPS = /[A-Z0-9]/;

export function textEm(text, bold, condensed) {
  const extra = bold ? 0.03 : 0;
  const k = condensed ? 0.82 : 1;
  return String(text).split('').reduce((sum, c) => {
    if (NARROW.test(c)) return sum + 0.28 * k;
    if (WIDE.test(c)) return sum + (0.88 + extra) * k;
    if (/[0-9]/.test(c)) return sum + 0.58 * k;
    if (CAPS.test(c)) return sum + (0.62 + extra) * k;
    // emoji and other wide glyphs
    if (c.charCodeAt(0) > 0x2000) return sum + 1.0;
    return sum + (0.54 + extra) * k;
  }, 0);
}

/** Greedy word wrap with the estimates: the number of lines `text` takes at `size` rem in `width` rem. */
export function countLines(text, size, width, bold, condensed) {
  const space = textEm(' ', bold, condensed) * size;
  let lines = 1;
  let used = 0;
  String(text).split(/\s+/).filter(Boolean).forEach((word) => {
    const w = textEm(word, bold, condensed) * size;
    if (used === 0) {
      lines += Math.max(0, Math.ceil(w / width) - 1);
      used = w % width || (w > 0 ? width : 0);
    } else if (used + space + w <= width) {
      used += space + w;
    } else {
      lines += 1 + Math.max(0, Math.ceil(w / width) - 1);
      used = w % width || width;
    }
  });
  return lines;
}

export const LINE_HEIGHT = 1.2;

/**
 * Largest size in [min, base] (0.1 steps) for which `text` fits `width` x `height` rem in at most `maxLines` lines.
 * @returns {{ size: number, lines: number, cut: boolean }} `lines` is the line-clamp to apply; `cut` = needs the ellipsis
 */
export default function fitText(text, {
  width, height, base, min = 3, maxLines = 99, bold = true, condensed = false, lineHeight = LINE_HEIGHT,
}) {
  const fits = (size) => {
    const lines = countLines(text, size, width, bold, condensed);
    return lines <= maxLines && lines * size * lineHeight <= height + 0.001 ? lines : 0;
  };
  for (let size = base; size >= min - 0.001; size = Math.round((size - 0.1) * 10) / 10) {
    const lines = fits(size);
    if (lines) {
      return { size, lines, cut: false };
    }
  }
  const room = Math.max(1, Math.min(maxLines, Math.floor((height + 0.001) / (min * lineHeight))));
  return { size: min, lines: room, cut: true };
}

/** One line: the largest size in [min, base] at which `text` fits `width`; `fits` false when even `min` does not. */
export function fitOneLine(text, {
  width, base, min = 3, bold = false, condensed = false,
}) {
  for (let size = base; size >= min - 0.001; size = Math.round((size - 0.1) * 10) / 10) {
    if (textEm(text, bold, condensed) * size <= width) {
      return { size, fits: true };
    }
  }
  return { size: min, fits: false };
}
