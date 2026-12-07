import { describe, it, expect } from 'vitest';
import paginate, { zonesPerPage, pageInterval, pagePeriodMs, END_RESERVE_MS } from './paginate';

const list = (n) => Array.from({ length: n }, (_, i) => i + 1);
const sizes = (n, per = 4) => paginate(list(n), per).map((p) => p.length);

describe('paginate (balanced)', () => {
  it('does not paginate up to zones_per_page', () => {
    [1, 2, 3, 4].forEach((n) => expect(paginate(list(n), 4)).toEqual([list(n)]));
  });

  it('splits 5, 6, 7 and 8 as 3+2, 3+3, 4+3 and 4+4, in the order of the CMS', () => {
    expect([5, 6, 7, 8].map((n) => sizes(n))).toEqual([[3, 2], [3, 3], [4, 3], [4, 4]]);
    expect(paginate(list(7), 4)).toEqual([[1, 2, 3, 4], [5, 6, 7]]);
  });

  it('follows a smaller zones_per_page', () => {
    expect(sizes(5, 3)).toEqual([3, 2]);
    expect(sizes(8, 3)).toEqual([3, 3, 2]);
    expect(sizes(3, 2)).toEqual([2, 1]);
    expect(sizes(4, 1)).toEqual([1, 1, 1, 1]);
  });
});

describe('page settings', () => {
  it('keeps zones_per_page in 1-4 (default 4)', () => {
    expect([1, 2, 4].map(zonesPerPage)).toEqual([1, 2, 4]);
    expect([0, 5, NaN, undefined, 2.5].map(zonesPerPage)).toEqual([4, 4, 4, 4, 4]);
  });

  it('clamps page_interval (the longest a page stays) to 5-120 s (not a number: 20)', () => {
    expect([2, 500, 45].map(pageInterval)).toEqual([5, 120, 45]);
    expect([NaN, undefined].map(pageInterval)).toEqual([20, 20]);
  });
});

describe('pagePeriodMs (every page the same share of the media, under the cap)', () => {
  it('splits a short media into equal pages in one turn', () => {
    expect(pagePeriodMs(25000, 2, 20)).toBe((25000 - END_RESERVE_MS) / 2);
    expect(pagePeriodMs(15000, 2, 20)).toBe((15000 - END_RESERVE_MS) / 2);
    expect(pagePeriodMs(15000, 4, 20)).toBe((15000 - END_RESERVE_MS) / 4);
  });

  it('adds whole turns of all the pages until each stays under the cap', () => {
    expect(pagePeriodMs(60000, 2, 20)).toBe((60000 - END_RESERVE_MS) / 4); // 2 turns
    expect(pagePeriodMs(120000, 2, 20)).toBeCloseTo((120000 - END_RESERVE_MS) / 6, 6); // 3 turns
    expect(pagePeriodMs(120000, 3, 20)).toBeCloseTo((120000 - END_RESERVE_MS) / 6, 6); // 2 turns
    expect(pagePeriodMs(90000, 2, 20)).toBeCloseTo((90000 - END_RESERVE_MS) / 6, 6); // 3 turns
  });

  it('always fills the media, less the end reserve, with whole turns and never passes the cap', () => {
    [10000, 15000, 25000, 30000, 45000, 60000, 75000, 100000, 180000].forEach((duration) => {
      [2, 3, 4].forEach((pages) => {
        const period = pagePeriodMs(duration, pages, 20);
        expect(period).toBeLessThanOrEqual(20000);
        expect(((duration - END_RESERVE_MS) / period) % pages).toBeCloseTo(0, 6);
      });
    });
  });

  it('falls back to the cap without a usable duration', () => {
    [undefined, NaN, 0, -5].forEach((d) => expect(pagePeriodMs(d, 2, 20)).toBe(20000));
    expect(pagePeriodMs(60000, 1, 20)).toBe(20000);
  });
});
