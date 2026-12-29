import { describe, it, expect } from 'vitest';
import { barMs, pickFact, readFacts } from './model';
import { exampleResult } from '../test-support/fixture';

describe('model', () => {
  const facts = readFacts(exampleResult());

  it('reads every fact of the example', () => {
    expect(facts).toHaveLength(exampleResult().facts.length);
  });

  it('drops an item with no fact and keeps one with no detail', () => {
    expect(readFacts({ facts: [null, { fact: ' ' }, { fact: 'A' }] })).toEqual([{ id: '', fact: 'A', detail: '' }]);
    expect(readFacts(undefined)).toEqual([]);
  });

  it('picks by iteration, wrapping around', () => {
    expect(pickFact(facts, 0)).toBe(facts[0]);
    expect(pickFact(facts, facts.length + 1)).toBe(facts[1]);
    expect(pickFact(facts, 'x')).toBe(facts[0]);
    expect(pickFact([], 3)).toBeNull();
  });

  it('lasts as long as the media, 15 seconds when unknown', () => {
    expect(barMs(20000)).toBe(20000);
    expect(barMs(undefined)).toBe(15000);
  });
});
