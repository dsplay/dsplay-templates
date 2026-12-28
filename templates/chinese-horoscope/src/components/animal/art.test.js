import { describe, it, expect } from 'vitest';
import { ART, mirror } from './art';
import { ANIMAL_IDS } from '../../lib/animals';

describe('the drawings', () => {
  it('has one for each of the twelve animals', () => {
    expect(Object.keys(ART)).toEqual(ANIMAL_IDS);
  });

  it('uses only absolute commands, inside the 100 x 100 box', () => {
    ANIMAL_IDS.forEach((id) => {
      [...ART[id].shapes, ...ART[id].lines, ...ART[id].solid].forEach((d) => {
        expect(d, id).toMatch(/^M[MCLQZ\d .]+$/);
        d.match(/[\d.]+/g).forEach((n) => expect(Number(n), `${id}: ${d}`).toBeLessThanOrEqual(100));
      });
    });
  });

  it('flips a path left to right', () => {
    expect(mirror('M31 38 C18 41.5 7 31 11 19')).toBe('M69 38 C82 41.5 93 31 89 19');
  });
});
