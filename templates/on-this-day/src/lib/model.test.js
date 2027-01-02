import { describe, it, expect } from 'vitest';
import {
  barMs, dayLabel, pickDay, readDays,
} from './model';
import { exampleResult } from '../test-support/fixture';

describe('model', () => {
  it('reads the days of the example and drops the empty ones', () => {
    expect(readDays(exampleResult())[0].facts).toHaveLength(3);
    expect(readDays({ days: [null, { date: '2027-01-01', facts: [{ year: 'x', text: 'a' }, { year: 1, text: ' ' }] }] })).toEqual([]);
    expect(readDays(undefined)).toEqual([]);
  });

  it('picks only the day of the date', () => {
    const days = [{ date: '2027-01-02' }];
    expect(pickDay(days, '2027-01-02')).toBe(days[0]);
    expect(pickDay(days, '2027-01-03')).toBeNull();
    // the CMS preview draws the template's own sample, on whatever date it is
    expect(pickDay(days, '2027-01-03', true)).toBe(days[0]);
    expect(pickDay([], '2027-01-03', true)).toBeNull();
  });

  it('says the day as the language does', () => {
    expect(['pt', 'en', 'es', 'fr', 'de', 'it', 'xx'].map((lng) => dayLabel('2027-01-01', lng))).toEqual(
      ['1º de janeiro', 'January 1', '1 de enero', '1er janvier', '1. Januar', '1º gennaio', 'January 1'],
    );
    expect(barMs(undefined)).toBe(20000);
  });
});
