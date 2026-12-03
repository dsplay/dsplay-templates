// Plate color (`color_primary`) and the ink that reads on it (tokens-impact.md section 2). Plain JS: no color-mix, no CSS vars.
import { contrast, parseColor, toHex } from '../../util/color';

export const INK = '#141414';
export const PAPER = '#FFFFFF';
export const DEFAULT_PLATE = '#FFD600';

/** "#RGB" / "#RRGGBB" -> "#RRGGBB" upper case; anything else (invalid color) -> the plate default of the network. */
export function normalizePlate(value) {
  const rgb = parseColor(String(value || ''));
  return rgb ? toHex(rgb).toUpperCase() : DEFAULT_PLATE;
}

/**
 * What reads on a color: ink if >= 7:1, else white if >= 4.5:1, else ink on paper (`onPaper` true: the caller puts it on a white block).
 * @returns {{ ink: string, onPaper: boolean }}
 */
export function readableOn(color) {
  if (contrast(INK, color) >= 7) {
    return { ink: INK, onPaper: false };
  }
  if (contrast(PAPER, color) >= 4.5) {
    return { ink: PAPER, onPaper: false };
  }
  return { ink: INK, onPaper: true };
}
