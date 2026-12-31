import { describe, it, expect } from 'vitest';
import {
  barMs, dateOf, pickDay, readDays,
} from './model';
import { exampleResult } from '../test-support/fixture';

describe('model', () => {
  it('reads the days of the example, oldest first', () => {
    const days = readDays(exampleResult());
    expect(days).toHaveLength(2);
    expect(days[0].date < days[1].date).toBe(true);
  });

  it('drops an item with no word, meaning or date and keeps one with no translation', () => {
    const days = readDays({ days: [null, { date: '2026-01-01', word: ' ', meaning: 'm' }, { word: 'A', meaning: 'm' }, { date: '2026-01-02', word: 'B', meaning: 'm', translation: null }] });
    expect(days).toEqual([{ date: '2026-01-02', word: 'B', pron: '', cls: '', meaning: 'm', example: '', translation: '' }]);
    expect(readDays(undefined)).toEqual([]);
  });

  it('picks the day of the date, else the latest before it, else the first', () => {
    const days = [{ date: '2026-01-02' }, { date: '2026-01-03' }];
    expect(pickDay(days, '2026-01-02')).toBe(days[0]);
    expect(pickDay(days, '2026-02-01')).toBe(days[1]);
    expect(pickDay(days, '2025-12-31')).toBe(days[0]);
    expect(pickDay([], '2026-01-02')).toBeNull();
    expect(dateOf(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });

  it('lasts as long as the media, 15 seconds when unknown', () => {
    expect(barMs(20000)).toBe(20000);
    expect(barMs(undefined)).toBe(15000);
  });
});
