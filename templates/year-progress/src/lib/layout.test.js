import { describe, it, expect } from 'vitest';
import {
  boardOf, dotsIn, isStrip, oneLine,
} from './layout';

const SIZES = [[1920, 1080], [1280, 720], [1080, 1920], [1080, 1080], [390, 1080], [800, 480], [320, 240]];
const inside = (box, w, h) => box.x >= 0 && box.y >= 0 && box.w > 0 && box.h > 0 && box.x + box.w <= w + 0.01 && box.y + box.h <= h + 0.01;

describe('boardOf', () => {
  it('keeps every box on the screen and the year above the cards', () => {
    for (const [w, h] of SIZES) {
      for (let count = 0; count <= 3; count += 1) {
        const board = boardOf(w, h, count);
        expect(board.cards).toHaveLength(count);
        for (const box of [board.title, board.info, board.main, ...board.cards]) expect(inside(box, w, h), `${w}x${h} ${count}`).toBe(true);
        if (count) expect(board.main.y + board.main.h).toBeLessThanOrEqual(board.cards[0].y);
      }
    }
  });
});

describe('dotsIn', () => {
  it('fits every day of the year in the box', () => {
    for (const box of [{ x: 0, y: 0, w: 1800, h: 500 }, { x: 10, y: 10, w: 300, h: 700 }]) {
      const dots = dotsIn(box, 366);
      expect(dots.cols * dots.rows).toBeGreaterThanOrEqual(366);
      expect(dots.w).toBeLessThanOrEqual(box.w + 0.01);
      expect(dots.h).toBeLessThanOrEqual(box.h + 0.01);
    }
  });
});

describe('strips and text', () => {
  it('tells a strip and shrinks a long line', () => {
    expect(isStrip(1920, 200)).toBe(true);
    expect(isStrip(1920, 1080)).toBe(false);
    expect(oneLine('abcdefghij', 100, 50)).toBeCloseTo(16.13, 1);
  });
});
