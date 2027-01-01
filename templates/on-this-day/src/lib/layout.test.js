import { describe, it, expect } from 'vitest';
import {
  fitAll, fitFont, headingOf, linesOf, stageOf,
} from './layout';

const SIZES = [
  [1920, 1080], [1366, 768], [1280, 720], [1024, 768], [800, 480], [3840, 2160], [1080, 1920], [768, 1024], [720, 1280], [480, 800], [1080, 1080],
  [1920, 945], [1920, 540], [1920, 480], [1920, 240], [1920, 120], [1920, 81], [1920, 56], [240, 1920], [120, 1920], [81, 1920], [56, 1920],
];

describe('layout', () => {
  it.each(SIZES)('keeps every box inside a %ix%i screen', (w, h) => {
    const stage = stageOf(w, h);
    expect([stage.width, stage.height]).toEqual(stage.rotated ? [h, w] : [w, h]);
    for (const area of [stage.icon, stage.title, stage.chip, stage.body, stage.bar].filter(Boolean)) {
      expect(area.w).toBeGreaterThan(0);
      expect(area.h).toBeGreaterThan(0);
      expect(area.x).toBeGreaterThanOrEqual(0);
      expect(area.y).toBeGreaterThanOrEqual(0);
      expect(area.x + area.w).toBeLessThanOrEqual(stage.width + 0.5);
      expect(area.y + area.h).toBeLessThanOrEqual(stage.height + 0.5);
    }
    expect(headingOf(stage, 'Neste dia na história', '1º de janeiro').title).toBeGreaterThanOrEqual(6);
  });

  it('turns the columns under 200 px into a strip on its side', () => {
    expect([56, 81, 120, 240].map((width) => stageOf(width, 1920).rotated)).toEqual([true, true, true, false]);
    expect(stageOf(120, 1920).kind).toBe('strip');
  });

  it('fits text in its box', () => {
    const size = fitFont('uma frase com algumas palavras para quebrar', 400, 200, 60);
    expect(linesOf('uma frase com algumas palavras para quebrar', 400, size) * size * 1.25).toBeLessThanOrEqual(200);
    expect(fitAll(['um', 'dois'], 400, 100, 90)).toBeLessThan(45);
    expect(fitFont('毎朝三十分日本語を勉強してから仕事に行きます', 400, 200, 60)).toBeGreaterThan(30);
  });
});
