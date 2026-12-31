import { describe, it, expect } from 'vitest';
import { gridOf, isStrip, stripOf } from './layout';

const inside = (cells, w, h) => cells.every((c) => c.x >= 0 && c.y >= 0 && c.x + c.w <= w + 0.5 && c.y + c.h <= h + 0.5);

describe('layout', () => {
  it('keeps every cell on screen, at every size and count', () => {
    [[1920, 1080], [1080, 1920], [1080, 1080], [390, 1080], [480, 270]].forEach(([w, h]) => {
      [1, 2, 3, 5, 8].forEach((count) => {
        const grid = gridOf(w, h, count, 3.1);
        expect(grid.cells).toHaveLength(count);
        expect(inside(grid.cells, w, h)).toBe(true);
      });
    });
  });

  it('shows as many cities as fit a strip', () => {
    expect(isStrip(1920, 120)).toBe(true);
    expect(stripOf(1920, 200, 6).fit).toBe(2);
    expect(stripOf(1920, 120, 6).fit).toBe(4);
    expect(inside(stripOf(900, 60, 8).cells, 900, 60)).toBe(true);
  });
});
