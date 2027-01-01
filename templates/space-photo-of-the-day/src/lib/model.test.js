import { describe, it, expect } from 'vitest';
import { barMs, pickDay, readDays } from './model';
import { exampleResult } from '../test-support/fixture';

describe('model', () => {
  it('reads the days of the example and drops the unusable ones', () => {
    expect(readDays(exampleResult())).toHaveLength(1);
    expect(readDays({ days: [null, { date: '2027-01-01', title: ' ', image: 'a.jpg' }, { date: '2027-01-01', title: 'A' }] })).toEqual([]);
    expect(readDays(undefined)).toEqual([]);
  });

  it('picks the day of the date, else the newest one already past', () => {
    const days = [{ date: '2027-01-02' }, { date: '2027-01-03' }];
    expect(pickDay(days, '2027-01-03')).toBe(days[1]);
    expect(pickDay(days, '2027-01-09')).toBe(days[1]);
    expect(pickDay(days, '2027-01-01')).toBe(days[0]);
    expect(pickDay([], '2027-01-01')).toBeNull();
    expect(barMs(undefined)).toBe(20000);
  });
});
