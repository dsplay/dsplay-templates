import { describe, it, expect } from 'vitest';
import fitText, { countLines } from './fit';

describe('fitText', () => {
  it('short text keeps the base size', () => {
    expect(fitText('Hello world', { width: 74, height: 34, base: 5, min: 4.5 })).toMatchObject({ size: 5, cut: false });
  });
  it('long text goes to the floor and is cut with an ellipsis', () => {
    const text = 'word '.repeat(80);
    const fit = fitText(text, { width: 74, height: 34, base: 5, min: 4.5 });
    expect(fit.size).toBe(4.5);
    expect(fit.cut).toBe(true);
    expect(fit.lines).toBeLessThanOrEqual(6);
  });
  it('wraps by words', () => {
    expect(countLines('aaaa bbbb', 5, 100, false)).toBe(1);
    expect(countLines('aaaa bbbb', 5, 12, false)).toBe(2);
  });
});
