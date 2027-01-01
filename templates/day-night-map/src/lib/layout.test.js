import { describe, it, expect } from 'vitest';
import {
  boardOf, isStrip, mapIn, oneLine, placeTags, stripOf,
} from './layout';

const inside = (box, w, h) => box.x >= 0 && box.y >= 0 && box.x + box.w <= w + 0.5 && box.y + box.h <= h + 0.5;

describe('layout', () => {
  it.each([[1920, 1080], [1280, 720], [1080, 1920], [1080, 1080], [390, 1080]])('keeps the map and eight cities inside %ix%i', (w, h) => {
    const board = boardOf(w, h, 8);
    [board.map, ...board.cells].forEach((box) => expect(inside(box, w, h)).toBe(true));
    expect(board.map.y + board.map.h).toBeLessThanOrEqual(board.cells[0].y + 0.5);
  });

  it('fits as many cities as a strip can show, beside the map', () => {
    expect(isStrip(1920, 200)).toBe(true);
    const strip = stripOf(1920, 200, 8);
    expect(strip.fit).toBeGreaterThan(1);
    expect(strip.fit).toBeLessThan(8);
    strip.cells.forEach((cell) => expect(inside(cell, 1920, 200)).toBe(true));
    expect(stripOf(1920, 200, 0).cells).toEqual([]);
  });

  it('keeps the map shape and shrinks a long name', () => {
    const map = mapIn(0, 0, 1000, 1000);
    expect(map.w / map.h).toBeCloseTo(360 / 138, 5);
    expect(oneLine('Johannesburg', 100, 40)).toBeLessThan(40);
  });

  it('moves a tag off another and drops one with no room', () => {
    const dot = {
      x: 50, y: 50, tagW: 40, tagH: 10,
    };
    const [first, second] = placeTags([dot, dot], 200, 100, 4);
    expect(first).not.toEqual(second);
    expect(placeTags([{ ...dot, tagW: 500 }], 200, 100, 4)).toEqual([undefined]);
  });
});
