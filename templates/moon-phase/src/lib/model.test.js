import { describe, it, expect } from 'vitest';
import {
  barMs, litPath, lngOf, readMoon,
} from './model';
import { longDate, shortDate } from './texts';
import { exampleResult } from '../test-support/fixture';

describe('readMoon', () => {
  it('reads the day, the phase and the next four', () => {
    const moon = readMoon(exampleResult());
    expect(moon).toMatchObject({
      day: 30, month: 12, phase: 'lastQuarter', illumination: 50, waxing: false, south: true,
    });
    expect(moon.next.map((n) => [n.phase, n.day, n.month])).toEqual([['new', 7, 1], ['firstQuarter', 15, 1], ['full', 22, 1], ['lastQuarter', 29, 1]]);
  });

  it('is null for an answer with no moon', () => {
    expect(readMoon(undefined)).toBeNull();
    expect(readMoon({})).toBeNull();
    expect(readMoon({ ...exampleResult(), phase: 'blue' })).toBeNull();
    expect(readMoon({ ...exampleResult(), date: 'today' })).toBeNull();
  });
});

describe('litPath', () => {
  it('mirrors the lit side between waxing and waning, and between the hemispheres', () => {
    expect(litPath(30, true, false).flip).toBe('scale(1 1)');
    expect(litPath(30, false, false).flip).toBe('scale(-1 1)');
    expect(litPath(30, true, true).flip).toBe('scale(-1 1)');
    expect(litPath(30, false, true).flip).toBe('scale(1 1)');
  });

  it('bends the terminator towards the light on a crescent and away from it on a gibbous', () => {
    expect(litPath(30, true, false).d).toContain('A18.40 46 0 0 0 0 -46Z');
    expect(litPath(80, true, false).d).toContain('A27.60 46 0 0 1 0 -46Z');
  });
});

describe('texts', () => {
  it('writes the date in the order of each language', () => {
    expect(longDate('pt', 30, 'Dezembro')).toBe('30 de dezembro');
    expect(longDate('en', 30, 'December')).toBe('December 30');
    expect(longDate('de', 30, 'Dezember')).toBe('30. Dezember');
    expect(shortDate('pt', 7, 'Janeiro')).toBe('7 jan');
    expect(shortDate('en', 7, 'January')).toBe('Jan 7');
  });

  it('takes the language from the locale and a default time', () => {
    expect(lngOf('pt_br')).toBe('pt');
    expect(barMs(0)).toBe(15000);
  });
});
