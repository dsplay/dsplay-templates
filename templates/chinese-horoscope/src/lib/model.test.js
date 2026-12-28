import { describe, it, expect } from 'vitest';
import { pickSigns } from '@horoscope/lib/model';
import {
  periodOf, readAnimals, readYear, recentYears,
} from './model';
import { ANIMAL_IDS, FIXED_ELEMENT, yearsOf } from './animals';
import { readingOf, headingOf } from './view';
import { exampleResult } from '../test-support/fixture';
import i18n from '../i18n';

const t = (key, values) => i18n.getFixedT('en')(key, values);

describe('readAnimals', () => {
  it('reads the twelve animals of the example answer in zodiac order', () => {
    const animals = readAnimals(exampleResult());
    expect(animals.map((a) => a.id)).toEqual(ANIMAL_IDS);
    expect(animals[0]).toMatchObject({
      element: 'water', years: [1936, 1948, 1960, 1972, 1984, 1996, 2008, 2020], love: 4, work: 5, health: 3, luckyNumber: 9, luckyColor: 'blue', compatible: 'dragon',
    });
  });

  it('fills in element and birth years from the table, and drops what it cannot trust', () => {
    const [animal] = readAnimals({
      year: { year: 2027 },
      animals: [{
        animal: 'goat', text: ' Hello ', element: 'air', years: ['x', null], luckyNumber: 0, luckyColor: 'mauve', compatible: 'goat', love: 'a',
      }],
    });
    expect(animal).toMatchObject({
      element: 'earth', years: [1931, 1943, 1955, 1967, 1979, 1991, 2003, 2015, 2027].slice(-8), text: 'Hello', keyword: '', love: 3, luckyNumber: null, luckyColor: null, compatible: null,
    });
  });

  it('counts the default years up to the player\'s date when the answer has no year', () => {
    const [animal] = readAnimals({ animals: [{ animal: 'rat', text: 'x' }] }, new Date(2026, 11, 28));
    expect(animal.years).toEqual(yearsOf('rat', 2026));
    expect(animal.years.at(-1)).toBe(2020);
  });

  it('drops an animal with no text, an unknown animal and a repeated one', () => {
    const animals = readAnimals({
      animals: [{ animal: 'ox', text: 'one' }, { animal: 'ox', text: 'two' }, { animal: 'rat', text: '' }, { animal: 'cat', text: 'x' }, null, { animal: 'pig', text: 'three' }],
    });
    expect(animals.map((a) => [a.id, a.text])).toEqual([['ox', 'one'], ['pig', 'three']]);
  });

  it('gives nothing for an answer with no animals', () => {
    expect(readAnimals(undefined)).toEqual([]);
    expect(readAnimals({})).toEqual([]);
    expect(readAnimals({ animals: 'x' })).toEqual([]);
  });

  it('keeps each animal\'s fixed element and the years of the right animal', () => {
    ANIMAL_IDS.forEach((id) => {
      expect(FIXED_ELEMENT[id]).toBeTruthy();
      yearsOf(id, 2027).forEach((year) => expect(ANIMAL_IDS[(year - 4) % 12]).toBe(id));
    });
  });
});

describe('which animal is shown', () => {
  const animals = readAnimals(exampleResult());

  it('is animals[iteration % 12], or the pair iteration % 6 for two a screen', () => {
    expect(pickSigns(animals, 0)[0].id).toBe('rat');
    expect(pickSigns(animals, 19)[0].id).toBe('goat');
    expect(pickSigns(animals, 7, 2).map((a) => a.id)).toEqual(['tiger', 'rabbit']);
  });
});

describe('the reading', () => {
  const year = {
    year: 2027, animal: 'goat', element: 'fire',
  };
  const today = new Date(2027, 2, 15);

  it('is daily unless the answer says yearly', () => {
    expect(periodOf({ period: 'yearly' })).toBe('yearly');
    expect(periodOf({ period: 'x' })).toBe('daily');
    expect(periodOf(undefined)).toBe('daily');
  });

  it('labels a daily reading with the player\'s date and a yearly one with the name of the year', () => {
    expect(headingOf(readingOf({ period: 'daily', year }, today, t))).toBe('Daily Chinese horoscope · Mar 15');
    expect(headingOf(readingOf({ period: 'yearly', year }, today, t))).toBe('Chinese horoscope 2027 · Year of the Fire Goat');
  });

  it('copes with a yearly answer with no year', () => {
    expect(headingOf(readingOf({ period: 'yearly' }, today, t))).toBe('Yearly Chinese horoscope');
    expect(readYear({ year: { year: 'x', animal: 'cat' } })).toEqual({ year: null, animal: null, element: null });
  });

  it('writes the recent birth years', () => {
    expect(recentYears([1972, 1984, 1996, 2008], 2)).toBe('1996 · 2008');
  });
});
