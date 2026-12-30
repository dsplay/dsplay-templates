import { describe, it, expect } from 'vitest';
import { stageOf } from './layout';

const SIZES = [
  [1920, 1080], [1366, 768], [1280, 720], [1024, 768], [800, 480], [3840, 2160], [1080, 1920], [768, 1024], [720, 1280], [480, 800], [1080, 1080],
  [1920, 945], [1920, 540], [1920, 480], [1920, 240], [1920, 120], [1920, 81], [1920, 56], [240, 1920], [120, 1920], [81, 1920], [56, 1920],
];

describe('layout', () => {
  it.each(SIZES)('keeps every box inside a %ix%i screen', (w, h) => {
    for (const count of [1, 2, 3, 4]) {
      const stage = stageOf(w, h, count);
      expect([stage.width, stage.height]).toEqual(stage.rotated ? [h, w] : [w, h]);
      const boxes = [stage.title, stage.value, stage.chart, stage.source, stage.bar, ...(stage.cards || [])].filter(Boolean);
      expect((stage.cards || []).length).toBe(count === 1 ? 0 : count);
      for (const box of boxes) {
        expect(box.w).toBeGreaterThan(0);
        expect(box.h).toBeGreaterThan(0);
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.y).toBeGreaterThanOrEqual(0);
        expect(box.x + box.w).toBeLessThanOrEqual(stage.width + 0.5);
        expect(box.y + box.h).toBeLessThanOrEqual(stage.height + 0.5);
      }
    }
  });
});
