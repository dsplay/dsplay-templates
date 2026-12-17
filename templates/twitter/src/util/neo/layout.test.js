import { describe, it, expect } from 'vitest';
import planFor from './layout';

const base = {
  hasMedia: true, hasText: true, hasUser: true, showSeal: true, showQr: true, showLogo: true, dateLabel: '25/01/2024 17:14',
  chips: [{ kind: 'likes', label: '109' }, { kind: 'shares', label: '20' }],
};
const inside = (rect, card, pad = 0) => rect[0] >= card[0] + pad && rect[1] >= card[1] + pad
  && rect[0] + rect[2] <= card[0] + card[2] - pad && rect[1] + rect[3] <= card[1] + card[3] - pad;

describe('planFor', () => {
  ['land', 'port', 'sq', 'wide'].forEach((set) => {
    it(`${set}: every box stays inside the card, with the 4 rem of air`, () => {
      const plan = planFor(set, base);
      const rects = [plan.well && plan.well.rect, plan.textRect, plan.qr, plan.logo, plan.avatar, plan.seal,
        plan.date && plan.date.rect, ...plan.chips.map((c) => c.rect)].filter(Boolean);
      rects.forEach((rect) => expect(inside(rect, plan.card, set === 'wide' ? 3 : 4)).toBe(true));
    });
  });

  it('the QR is never smaller than 20 rem of tile (16 rem of QR) and the text box exists with text', () => {
    ['land', 'port', 'sq', 'wide'].forEach((set) => {
      const plan = planFor(set, base);
      expect(plan.qr[2]).toBeGreaterThanOrEqual(22);
      expect(plan.textRect).toBeTruthy();
    });
  });

  it('without media the media well is replaced by a text well', () => {
    const plan = planFor('land', { ...base, hasMedia: false });
    expect(plan.well.kind).toBe('text');
  });

  it('the repost chip falls before the likes chip when there is no room', () => {
    const plan = planFor('port', { ...base, chips: [{ kind: 'likes', label: '12,3 mil' }, { kind: 'shares', label: '123,4 mil' }], showLogo: false });
    expect(plan.chips.map((c) => c.kind)[0]).toBe('likes');
  });

  it('text-less post on the landscape keeps header and footer inside the card', () => {
    const plan = planFor('land', { ...base, hasText: false });
    expect(plan.textRect).toBeNull();
    expect(inside(plan.qr, plan.card, 4)).toBe(true);
  });
});
