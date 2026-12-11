import { describe, it, expect } from 'vitest';
import { onPlate, plateOf, INK, PAPER } from './palette';
import { contrast } from '../color';

describe('onPlate', () => {
  it('ink on the signal yellow and orange (13.05:1, 8.4:1)', () => {
    expect(onPlate('#FFD600')).toEqual({ color: INK, background: '#FFD600' });
    expect(onPlate('#FF9500').color).toBe(INK);
    expect(contrast(INK, '#FFD600')).toBeGreaterThan(13);
  });
  it('white on the signal red (5.5:1)', () => {
    expect(onPlate('#D50000').color).toBe(PAPER);
  });
  it('black and white plates', () => {
    expect(onPlate('#000000').color).toBe(PAPER);
    expect(onPlate('#FFFFFF').color).toBe(INK);
  });
  it('a mid gray reaches neither 7:1 with ink nor 4.5:1 with white: ink on a paper block', () => {
    const r = onPlate('#777777');
    expect(r).toEqual({ color: INK, background: PAPER });
  });
  it('plateOf falls back to the default', () => {
    expect(plateOf('nope')).toBe('#FFD600');
    expect(plateOf('#D50000')).toBe('#D50000');
  });
});

describe('barTile', () => {
  it('ink tile with a plate glyph on yellow, white glyph on red, paper tile on black', async () => {
    const { barTile } = await import('./palette');
    expect(barTile('#FFD600')).toEqual({ background: INK, glyph: '#FFD600' });
    expect(barTile('#D50000').glyph).toBe(PAPER);
    expect(barTile('#000000')).toEqual({ background: PAPER, glyph: INK });
  });
});
