// The colors of -impact (tokens-impact.md): ink, paper and the plate (color_primary, flat). Plain arithmetic, no color-mix().
import { contrast, parseColor } from '../color';

export const INK = '#141414';
export const PAPER = '#FFFFFF';
export const DEFAULT_PLATE = '#FFD600';

/** The operator's plate color, or the default of the network when it is missing or not a color. */
export function plateOf(value) {
  return parseColor(value) ? String(value).trim() : DEFAULT_PLATE;
}

/**
 * Text color on a flat color of the operator (spec section 3): ink when it reaches 7:1, else white when it reaches 4.5:1,
 * else ink on a paper block. @returns {{ color: string, background: string }} `background` = the color to paint behind the text.
 */
export function onPlate(plate) {
  if (contrast(INK, plate) >= 7) {
    return { color: INK, background: plate };
  }
  if (contrast(PAPER, plate) >= 4.5) {
    return { color: PAPER, background: plate };
  }
  return { color: INK, background: PAPER };
}

/** The network tile of the bars: ink with a plate (or white) glyph; on a dark plate it turns paper with an ink glyph so it never disappears. */
export function barTile(plate) {
  if (contrast(INK, plate) < 3) {
    return { background: PAPER, glyph: INK };
  }
  return { background: INK, glyph: contrast(plate, INK) >= 7 ? plate : PAPER };
}
