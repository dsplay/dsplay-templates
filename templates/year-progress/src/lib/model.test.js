import { describe, it, expect } from 'vitest';
import {
  clockOffset, isOn, percentText, progressAt,
} from './model';

const at = (y, m, d, h = 0, min = 0) => new Date(y, m, d, h, min).getTime();

describe('progressAt', () => {
  it('counts the year, month, quarter and week', () => {
    expect(progressAt(at(2027, 7, 14, 12))).toEqual({
      year: 2027,
      day: 226,
      total: 365,
      left: 139,
      percent: 61.7,
      month: { index: 7, percent: 43.5 },
      quarter: { number: 3, percent: 48.3 },
      week: { number: 32, percent: 78.5 },
    });
  });

  it('moves during the first day of the year', () => {
    expect(progressAt(at(2027, 0, 1, 12)).percent).toBe(0.1);
  });

  it('writes one decimal with the separator of the language', () => {
    expect([percentText(0.1, 'pt'), percentText(61, 'en')]).toEqual(['0,1%', '61.0%']);
  });

  it('starts at zero and only reaches the end when the year is over', () => {
    expect(progressAt(at(2027, 0, 1))).toMatchObject({ day: 1, percent: 0, week: { number: 53, percent: 57.1 } });
    expect(progressAt(at(2027, 11, 31, 23, 59))).toMatchObject({ day: 365, left: 0, percent: 99.9 });
    expect(progressAt(at(2028, 11, 31))).toMatchObject({ day: 366, total: 366 });
    expect(progressAt(at(2027, 0, 4)).week.number).toBe(1);
  });
});

describe('media', () => {
  it('reads a switch as on unless it says no', () => {
    expect([undefined, true, 'true', 1].map(isOn)).toEqual([true, true, true, true]);
    expect([false, 'false', 0, '0'].map(isOn)).toEqual([false, false, false, false]);
  });

  it('corrects a device clock by the player timestamp', () => {
    expect(clockOffset(5000, 2000)).toBe(3000);
    expect(clockOffset(undefined, 2000)).toBe(0);
  });
});
