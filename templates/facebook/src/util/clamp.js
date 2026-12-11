// Fits a text into a box WITHOUT measuring the DOM (spec redes-sociais-neo-base, section 4): the biggest size in
// [min, base] for which the text fits `lines` lines; at the floor, the text is cut at a word with an ellipsis and
// never ends on a lonely hashtag. The CSS `-webkit-line-clamp` stays as the safety net.
import { textEm } from './fit';
import { shownText } from './post';

export const LINE_HEIGHT = 1.2;
const SPACE = 0.28;

/** Lines a text takes at `size` rem in `width` rem (greedy wrap by words; a word longer than a line breaks). */
export function linesOf(text, size, width, bold = false) {
  const words = String(text).split(' ').filter(Boolean);
  if (words.length === 0) {
    return 0;
  }
  const room = width / size; // em per line
  let lines = 1;
  let used = 0;
  words.forEach((word) => {
    const em = textEm(word, bold);
    if (em > room) {
      const broken = Math.ceil(em / room);
      lines += used > 0 ? broken : broken - 1;
      used = em - (broken - 1) * room;
    } else if (used === 0) {
      used = em;
    } else if (used + SPACE + em <= room) {
      used += SPACE + em;
    } else {
      lines += 1;
      used = em;
    }
  });
  return lines;
}

const fits = (text, size, { width, height, lines, bold }) => {
  const n = linesOf(text, size, width, bold);
  return n <= lines && n * size * LINE_HEIGHT <= height + 0.001;
};

/** Cuts at a word, drops hashtags/mentions left dangling at the end, and adds the ellipsis. */
export function cutAt(text, count) {
  const words = text.slice(0, count).replace(/\s+\S*$/, '').split(' ');
  while (words.length > 1 && /^[#@]/.test(words[words.length - 1])) {
    words.pop();
  }
  return `${words.join(' ').replace(/[\s,.;:!?-]+$/, '')}…`;
}

/**
 * @param {string} text the text as written (links still full)
 * @param {{ width: number, height: number, base: number, min: number, lines: number, bold?: boolean }} box rem
 * @returns {{ size: number, text: string, cut: boolean, lines: number }}
 */
export default function fitText(text, box) {
  const {
    base, min, lines, bold = false,
  } = box;
  const shown = shownText(text);
  for (let size = base; size >= min - 0.001; size = Math.round((size - 0.1) * 10) / 10) {
    if (fits(shown, size, box)) {
      return {
        size, text, cut: false, lines: Math.min(lines, linesOf(shown, size, box.width, bold)),
      };
    }
  }
  // does not fit even at the floor: the biggest start that fits, cut at a word
  let low = 0;
  let high = text.length;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (fits(shownText(cutAt(text, mid)), min, box)) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }
  const out = cutAt(text, Math.max(low, 1));
  return {
    size: min, text: out, cut: true, lines: Math.min(lines, linesOf(shownText(out), min, box.width, bold)),
  };
}
