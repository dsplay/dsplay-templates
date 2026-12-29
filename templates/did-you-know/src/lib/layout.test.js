import { describe, it, expect } from 'vitest';
import { stageOf, typeOf } from './layout';
import { readFacts } from './model';
import { exampleResult } from '../test-support/fixture';

const SIZES = [
  [1920, 1080], [1366, 768], [1280, 720], [1024, 768], [800, 480], [3840, 2160], [1080, 1920], [768, 1024], [720, 1280], [480, 800], [1080, 1080],
  [1920, 945], [1920, 540], [1920, 480], [1920, 240], [1920, 120], [1920, 81], [1920, 56], [240, 1920], [120, 1920], [81, 1920], [56, 1920],
];

describe('layout', () => {
  const fact = readFacts(exampleResult())[0];

  it.each(SIZES)('keeps every box inside a %ix%i screen', (w, h) => {
    const stage = stageOf(w, h);
    expect([stage.width, stage.height]).toEqual(stage.rotated ? [h, w] : [w, h]);
    for (const box of [stage.lamp, stage.title, stage.chip, stage.fact, stage.detail, stage.bar].filter(Boolean)) {
      expect(box.w).toBeGreaterThan(0);
      expect(box.h).toBeGreaterThan(0);
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.x + box.w).toBeLessThanOrEqual(stage.width + 0.5);
      expect(box.y + box.h).toBeLessThanOrEqual(stage.height + 0.5);
    }
    const type = typeOf(stage, { title: 'Você sabia?', chip: 'Ciências', fact });
    expect(type.title).toBeGreaterThanOrEqual(6);
    expect(type.fact).toBeGreaterThanOrEqual(6);
  });

  it('turns the columns under 200 px into a strip on its side', () => {
    expect([56, 81, 120, 240].map((width) => stageOf(width, 1920).rotated)).toEqual([true, true, true, false]);
    expect(stageOf(120, 1920).kind).toBe('strip');
  });
});
