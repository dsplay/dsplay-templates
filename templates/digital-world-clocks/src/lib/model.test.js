import { describe, it, expect } from 'vitest';
import {
  cityClock, clockOffset, differenceText, readCities, useTwelveHours as twelveHours, zoneOffset,
} from './model';

const JANUARY = Date.UTC(2027, 0, 1, 12, 5);
const JULY = Date.UTC(2027, 6, 1, 12, 5);

describe('readCities', () => {
  it('keeps the known cities in slot order and falls back to the screen time', () => {
    expect(readCities({ city_01: 'Tokyo', city_02: '', city_03: 'Atlantis', city_04: 'Local' })).toEqual(['Tokyo', 'Local']);
    expect(readCities({})).toEqual(['Local']);
  });
});

describe('time zones', () => {
  it('follows daylight saving', () => {
    expect(zoneOffset('Europe/London', JANUARY)).toBe(0);
    expect(zoneOffset('Europe/London', JULY)).toBe(60);
    expect(zoneOffset('America/Sao_Paulo', JANUARY)).toBe(-180);
    expect(zoneOffset('Nowhere/Nothing', JANUARY)).toBeUndefined();
  });

  it('writes a city in 24 and 12 hours, on its own day', () => {
    expect(cityClock('Tokyo', JANUARY, false)).toMatchObject({
      time: '21:05', suffix: '', daylight: false, day: 1,
    });
    expect(cityClock('Tokyo', JANUARY, true)).toMatchObject({ time: '9:05', suffix: 'PM' });
    expect(cityClock('Tokyo', Date.UTC(2027, 0, 1, 20), false)).toMatchObject({ time: '05:00', day: 2 });
  });

  it('writes the difference', () => {
    expect(differenceText(180)).toBe('+3 h');
    expect(differenceText(-120)).toBe('−2 h');
    expect(differenceText(330)).toBe('+5 h 30');
  });
});

describe('hour format', () => {
  it('follows the screen language unless the media says otherwise', () => {
    expect(twelveHours('auto', 'en_US')).toBe(true);
    expect(twelveHours(undefined, 'en_GB')).toBe(false);
    expect(twelveHours('auto', 'pt_BR')).toBe(false);
    expect(twelveHours('12h', 'pt_BR')).toBe(true);
    expect(twelveHours('24h', 'en_US')).toBe(false);
  });

  it('corrects a device clock by the player timestamp', () => {
    expect(clockOffset(5000, 2000)).toBe(3000);
    expect(clockOffset(undefined, 2000)).toBe(0);
  });
});
