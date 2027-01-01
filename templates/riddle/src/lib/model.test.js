import { describe, it, expect } from 'vitest';
import {
  barMs, pickRiddle, readRiddles, revealMs,
} from './model';
import { exampleResult } from '../test-support/fixture';

describe('model', () => {
  it('reads the riddles of the example and drops the unusable ones', () => {
    expect(readRiddles(exampleResult())).toHaveLength(2);
    expect(readRiddles({ riddles: [null, { question: 'q', answer: ' ' }, { question: ' ', answer: 'a' }] })).toEqual([]);
    expect(readRiddles(undefined)).toEqual([]);
  });

  it('takes one a play, in turn', () => {
    const riddles = ['a', 'b'];
    expect([undefined, 0, 1, 2].map((i) => pickRiddle(riddles, i))).toEqual(['a', 'a', 'b', 'a']);
    expect(pickRiddle([], 1)).toBeNull();
  });

  it('answers a little after half of the time', () => {
    expect(barMs(undefined)).toBe(20000);
    expect(revealMs(20000)).toBe(11000);
  });
});
