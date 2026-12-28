// What an answer ("chinese-horoscope/1") becomes on screen. Pure functions, tested in model.test.js. What is the same as the western horoscope (which
// screen, scores, dates) comes from its model.
import { levelOf } from '@horoscope/lib/model';
import { COLOR_IDS } from '@horoscope/lib/zodiac';
import {
  ANIMAL_IDS, ELEMENTS, FIXED_ELEMENT, yearsOf,
} from './animals';

export const SCHEMA = 'chinese-horoscope/1';

const text = (value) => (typeof value === 'string' ? value.trim() : '');

const whole = (value) => {
  const n = Math.round(Number(value));
  return Number.isFinite(n) && n > 0 ? n : null;
};

/** "daily" unless the answer says "yearly". */
export const periodOf = (result) => (result && result.period === 'yearly' ? 'yearly' : 'daily');

/** The current Chinese year of the answer; what cannot be trusted is null. */
export function readYear(result) {
  const year = (result && result.year) || {};
  return {
    year: whole(year.year),
    animal: ANIMAL_IDS.includes(year.animal) ? year.animal : null,
    element: ELEMENTS.includes(year.element) ? year.element : null,
  };
}

/**
 * The animals of an answer, in zodiac order, each one complete: element and birth years come from the table when the answer lacks them, the three scores
 * are 1 to 5, and what cannot be trusted (an unknown lucky colour, a match that is not an animal) is null so a style leaves that line out. An animal with
 * no text or an unknown id is dropped; the first of a repeated animal wins.
 */
export function readAnimals(result, today = new Date()) {
  const list = result && Array.isArray(result.animals) ? result.animals : [];
  const until = readYear(result).year || today.getFullYear();
  const byId = new Map();
  list.forEach((entry) => {
    if (!entry || !ANIMAL_IDS.includes(entry.animal) || byId.has(entry.animal) || !text(entry.text)) return;
    const years = (Array.isArray(entry.years) ? entry.years : []).map(whole).filter((y) => y >= 1900 && y <= 2200).sort((a, b) => a - b);
    byId.set(entry.animal, {
      id: entry.animal,
      element: ELEMENTS.includes(entry.element) ? entry.element : FIXED_ELEMENT[entry.animal],
      years: years.length ? years : yearsOf(entry.animal, until),
      keyword: text(entry.keyword),
      text: text(entry.text),
      love: levelOf(entry.love),
      work: levelOf(entry.work),
      health: levelOf(entry.health),
      luckyNumber: whole(entry.luckyNumber),
      luckyColor: COLOR_IDS.includes(entry.luckyColor) ? entry.luckyColor : null,
      compatible: ANIMAL_IDS.includes(entry.compatible) && entry.compatible !== entry.animal ? entry.compatible : null,
    });
  });
  return ANIMAL_IDS.filter((id) => byId.has(id)).map((id) => byId.get(id));
}

/** The last `count` birth years as "1984 · 1996 · 2008". */
export const recentYears = (years, count) => years.slice(-count).join(' · ');
