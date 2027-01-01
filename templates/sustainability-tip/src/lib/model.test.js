import { describe, it, expect } from 'vitest';
import { barMs, pickTip, readTips } from './model';
import { exampleResult } from '../test-support/fixture';

describe('model', () => {
  const tips = readTips(exampleResult());

  it('reads every tip of the example', () => {
    expect(tips).toHaveLength(exampleResult().tips.length);
  });

  it('drops an item with no tip and keeps one with no detail', () => {
    expect(readTips({ tips: [null, { tip: ' ' }, { tip: 'A' }] })).toEqual([{ id: '', tip: 'A', detail: '' }]);
    expect(readTips(undefined)).toEqual([]);
  });

  it('picks by iteration, wrapping around', () => {
    expect(pickTip(tips, 0)).toBe(tips[0]);
    expect(pickTip(tips, tips.length + 1)).toBe(tips[1]);
    expect(pickTip(tips, 'x')).toBe(tips[0]);
    expect(pickTip([], 3)).toBeNull();
  });

  it('lasts as long as the media, 15 seconds when unknown', () => {
    expect(barMs(20000)).toBe(20000);
    expect(barMs(undefined)).toBe(15000);
  });
});
