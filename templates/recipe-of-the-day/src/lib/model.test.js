import { describe, it, expect } from 'vitest';
import {
  barMs, dateOf, pickDay, readDays,
} from './model';
import { exampleResult } from '../test-support/fixture';

describe('model', () => {
  it('reads the days of the example and drops a recipe with no ingredients or steps', () => {
    expect(readDays(exampleResult())).toHaveLength(2);
    expect(readDays({ days: [null, { date: '2027-01-01', name: 'A', ingredients: [], steps: ['s'] }, { date: '2027-01-01', name: 'B', ingredients: ['i'] }] })).toEqual([]);
    expect(readDays(undefined)).toEqual([]);
  });

  it('picks the day of the date, else the latest before it, else the first', () => {
    const days = [{ date: '2027-01-02' }, { date: '2027-01-03' }];
    expect(pickDay(days, '2027-02-01')).toBe(days[1]);
    expect(pickDay(days, '2026-12-31')).toBe(days[0]);
    expect(dateOf(new Date(2027, 0, 5, 23, 59))).toBe('2027-01-05');
    expect(barMs(undefined)).toBe(30000);
  });
});
