import { describe, it, expect } from 'vitest';
import { num, readIndicators } from './model';

const item = (id, value = 1) => ({
  id, value, month: '2026-11', history: [{ month: '2026-10', value: 2 }, { month: 'bad', value: 3 }],
});

describe('model', () => {
  it('keeps the fixed order and drops what it cannot read', () => {
    const read = readIndicators({ indicators: [item('cdi'), item('other'), item('selic'), item('ipca', NaN)] });
    expect(read.map((i) => i.id)).toEqual(['selic', 'cdi']);
    expect(read[0].history).toEqual([{ value: 2, year: 2026, month: 10 }]);
  });

  it('has nothing to show for an empty answer', () => {
    expect(readIndicators({})).toBeNull();
    expect(readIndicators(undefined)).toBeNull();
  });

  it('writes a comma except in english', () => {
    expect([num(13.75, 'pt'), num(-0.3, 'en')]).toEqual(['13,75', '-0.30']);
  });
});
