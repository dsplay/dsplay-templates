import { describe, it, expect } from 'vitest';
import {
  barMs, lngOf, money, readFlag,
} from './model';
import { exampleResult } from '../test-support/fixture';

describe('readFlag', () => {
  it('reads the month, the flag, its cost and the history', () => {
    expect(readFlag(exampleResult())).toMatchObject({
      flag: 'green', cost: 0, year: 2026, month: 12,
    });
    expect(readFlag(exampleResult()).history.map((m) => m.month)).toEqual([7, 8, 9, 10, 11, 12]);
  });

  it('refuses an answer with an unknown flag, month or cost', () => {
    for (const result of [undefined, {}, { ...exampleResult(), flag: 'purple' }, { ...exampleResult(), month: '2026-13' }, { ...exampleResult(), costPer100kWh: '1' }]) {
      expect(readFlag(result)).toBeNull();
    }
  });
});

describe('money', () => {
  it('writes two or three decimals, with a comma except in english', () => {
    expect(money(1.885, 'pt')).toBe('R$ 1,885');
    expect(money(14.2, 'pt')).toBe('R$ 14,20');
    expect(money(4.463, 'en')).toBe('R$ 4.463');
  });
});

describe('lngOf and barMs', () => {
  it('take the language of the locale and default the duration', () => {
    expect(lngOf('pt_br')).toBe('pt');
    expect(barMs(undefined)).toBe(15000);
    expect(barMs(20000)).toBe(20000);
  });
});
