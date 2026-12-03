import { describe, it, expect } from 'vitest';
import {
  DEFAULT_PLATE, INK, PAPER, inkOn, plateOf,
} from './plate';
import { contrast } from './color';

describe('plateOf', () => {
  it('keeps a valid color, upper case, and falls back to the Instagram orange', () => {
    expect(plateOf('#d50000')).toBe('#D50000');
    expect(plateOf('fc0')).toBe('#FFCC00');
    expect(plateOf('not a color')).toBe(DEFAULT_PLATE);
    expect(plateOf('')).toBe(DEFAULT_PLATE);
  });
});

describe('inkOn (tokens-impact section 2)', () => {
  it('uses ink on the signal colors that give 7:1', () => {
    expect(inkOn('#FFD600')).toEqual({ color: INK, paper: false });
    expect(inkOn('#FF9500')).toEqual({ color: INK, paper: false });
    expect(contrast(INK, '#FF9500')).toBeGreaterThan(8);
  });

  it('uses white on red (5.5:1) and on black', () => {
    expect(inkOn('#D50000')).toEqual({ color: PAPER, paper: false });
    expect(inkOn('#000000')).toEqual({ color: PAPER, paper: false });
  });

  it('falls back to ink on paper when neither reads', () => {
    const mid = '#8A8A8A';
    expect(contrast(INK, mid)).toBeLessThan(7);
    expect(contrast(PAPER, mid)).toBeLessThan(4.5);
    expect(inkOn(mid).paper).toBe(true);
  });

  it('reads white pure as ink', () => {
    expect(inkOn('#FFFFFF')).toEqual({ color: INK, paper: false });
  });
});
