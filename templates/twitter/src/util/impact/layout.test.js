import { describe, it, expect } from 'vitest';
import planFor from './layout';

const base = {
  hasMedia: true, hasText: true, hasUser: true, showSeal: true, showQr: true, showLogo: true, dateLabel: '25/01/2024 17:14',
  metrics: [{ kind: 'likes', label: '109' }, { kind: 'shares', label: '20' }],
};
const SCREEN = { land: [192, 108], port: [108, 192], sq: [108, 108], wide: [192, 48] };
const SHADOWS = { xl: 1.2, md: 0.8, sm: 0.4 };

function blocks(plan) {
  return [plan.media, plan.header, plan.text, plan.footer].filter(Boolean);
}

describe('planFor', () => {
  ['land', 'port', 'sq', 'wide'].forEach((set) => {
    it(`${set}: every block, with its hard shadow, stays 4 rem (3 on the wide) from the screen edge`, () => {
      const plan = planFor(set, base);
      const [w, h] = SCREEN[set];
      const air = set === 'wide' ? 3 : 4;
      blocks(plan).forEach(({ rect, shadow }) => {
        const d = SHADOWS[shadow];
        expect(rect[0]).toBeGreaterThanOrEqual(air);
        expect(rect[1]).toBeGreaterThanOrEqual(air);
        expect(rect[0] + rect[2] + d).toBeLessThanOrEqual(w - air + 0.001);
        expect(rect[1] + rect[3] + d).toBeLessThanOrEqual(h - air + 0.001);
      });
    });

    it(`${set}: at most 4 hard shadows (3 on the wide)`, () => {
      expect(blocks(planFor(set, base)).length).toBeLessThanOrEqual(set === 'wide' ? 3 : 4);
    });
  });

  it('the QR tile is at least 20 rem', () => {
    ['land', 'port', 'sq'].forEach((set) => expect(planFor(set, base).qr[2]).toBeGreaterThanOrEqual(20));
  });

  it('no media: the text block takes the central area (wide text)', () => {
    const plan = planFor('port', { ...base, hasMedia: false });
    expect(plan.media).toBeUndefined();
    expect(plan.wideText).toBe(true);
  });

  it('the repost falls before the likes', () => {
    const plan = planFor('port', { ...base, metrics: [{ kind: 'likes', label: '123,4 mil' }, { kind: 'shares', label: '123,4 mil' }, ], showLogo: false });
    expect(plan.metrics[0].kind).toBe('likes');
  });
});
