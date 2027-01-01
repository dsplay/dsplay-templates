import { describe, it, expect } from 'vitest';
import { isDaylight, nightPath, subsolarPoint } from './sun';

const NEW_YEAR_EVE = Date.UTC(2026, 11, 31, 22, 5);

describe('subsolarPoint', () => {
  it('finds the sun over the South Pacific on 31 December at 22:05 UTC', () => {
    const sun = subsolarPoint(NEW_YEAR_EVE);
    expect(sun.latitude).toBeCloseTo(-23.05, 0);
    expect(sun.longitude).toBeCloseTo(-150.5, 0);
  });

  it('crosses the equator northwards in March', () => {
    expect(subsolarPoint(Date.UTC(2027, 2, 15)).latitude).toBeLessThan(0);
    expect(subsolarPoint(Date.UTC(2027, 2, 25)).latitude).toBeGreaterThan(0);
  });
});

describe('isDaylight', () => {
  it('tells which cities have the sun up', () => {
    const sun = subsolarPoint(NEW_YEAR_EVE);
    expect(isDaylight(sun, 35.7, 139.7)).toBe(true); // Tokyo, 07:05
    expect(isDaylight(sun, -33.9, 151.2)).toBe(true); // Sydney, 09:05
    expect(isDaylight(sun, 51.5, -0.13)).toBe(false); // London, 22:05
    expect(isDaylight(sun, 40.7, -74)).toBe(false); // New York, 17:05
  });
});

describe('nightPath', () => {
  it('closes over the north pole in December and over the south one in June', () => {
    expect(nightPath(subsolarPoint(NEW_YEAR_EVE), 80, -58)).toContain('L372 -20L-12 -20Z');
    expect(nightPath(subsolarPoint(Date.UTC(2027, 5, 21)), 80, -58)).toContain('L372 158L-12 158Z');
  });
});
