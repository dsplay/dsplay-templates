import { describe, it, expect } from 'vitest';
import {
  barMs, clockAt, lngOf, momentAt, readSun,
} from './model';
import { exampleResult } from '../test-support/fixture';

const HOUR = 3600000;

describe('readSun', () => {
  it('reads the place and the days', () => {
    const sun = readSun(exampleResult());
    expect(sun.place).toBe('Lisboa');
    expect(sun.days).toHaveLength(2);
    expect(sun.days[0]).toMatchObject({ rise: '07:54', set: '17:24', minutes: 570 });
  });

  it('is null for an answer with no readable day', () => {
    expect(readSun(undefined)).toBeNull();
    expect(readSun({})).toBeNull();
    expect(readSun({ days: [{ date: 'today', until: 1 }] })).toBeNull();
    expect(readSun({ days: [{ date: '2026-12-31', until: 1 }] })).toBeNull();
  });
});

describe('clockAt', () => {
  // a sunrise at 05:24 in a place three hours behind UTC, whatever zone this machine is in
  const riseAt = Date.UTC(2026, 11, 31, 8, 24, 10);
  const day = { polar: null, rise: '05:24', riseAt };

  it('writes the time on the clock of the place', () => {
    expect(clockAt([day], day, riseAt)).toBe('05:24');
    expect(clockAt([day], day, riseAt + 10 * HOUR)).toBe('15:24');
    expect(clockAt([day], day, riseAt + 20 * HOUR)).toBe('01:24');
  });

  it('borrows the difference from another day when today has no sunrise', () => {
    const polar = { polar: 'day' };
    expect(clockAt([polar, day], polar, riseAt)).toBe('05:24');
  });
});

describe('momentAt', () => {
  const { days } = readSun(exampleResult());
  const [today, tomorrow] = days;

  it('follows the sun over the day', () => {
    expect(momentAt(days, today.riseAt - HOUR)).toMatchObject({ phase: 'before', progress: 0, rise: '07:54' });
    expect(momentAt(days, (today.riseAt + today.setAt) / 2)).toMatchObject({ phase: 'up', progress: 0.5 });
    expect(momentAt(days, today.setAt + HOUR)).toMatchObject({ phase: 'after', progress: 1, rise: '07:55' });
  });

  it('turns to the next day after midnight, and stays on the last one when the answer ran out', () => {
    expect(momentAt(days, today.until + HOUR).today).toBe(tomorrow);
    expect(momentAt(days, tomorrow.until + 48 * HOUR).today).toBe(tomorrow);
  });

  it('has no times on a polar day', () => {
    const sun = readSun({ days: [{ date: '2026-06-21', until: today.until, polar: 'day', minutes: 1440 }] });
    expect(momentAt(sun.days, 0)).toMatchObject({ phase: 'polarDay', rise: null });
  });
});

describe('small helpers', () => {
  it('takes the language from the locale and a default time', () => {
    expect(lngOf('pt_br')).toBe('pt');
    expect(barMs(0)).toBe(15000);
  });
});
