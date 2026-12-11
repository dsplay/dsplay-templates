// The plate (`color_primary`) and the ink that reads on it (tokens-impact.md section 2). Plain JS: no color-mix, no CSS vars.
import { contrast, parseColor, toHex } from './color';

export const INK = '#141414';
export const PAPER = '#FFFFFF';
export const DEFAULT_PLATE = '#FF9500';

/** The plate color: the operator's `color_primary` when it is a valid hex color, else the network's (Instagram orange). */
export function plateOf(value) {
  const rgb = parseColor(value);
  return rgb ? toHex(rgb).toUpperCase() : DEFAULT_PLATE;
}

/**
 * Text straight on a color (marker of a hashtag, the bars): ink if >= 7:1, else white if >= 4.5:1, else ink on paper.
 * @returns {{ color: string, paper: boolean }} `paper: true` = neither reads, so the area must be paper instead of the color
 */
export function inkOn(color) {
  if (contrast(INK, color) >= 7) {
    return { color: INK, paper: false };
  }
  if (contrast(PAPER, color) >= 4.5) {
    return { color: PAPER, paper: false };
  }
  return { color: INK, paper: true };
}
