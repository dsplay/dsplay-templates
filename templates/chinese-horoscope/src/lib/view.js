import { COLOR_LABEL } from '@horoscope/lib/labels';
import { shortDate } from '@horoscope/lib/model';
import { COLOR_HEX } from '@horoscope/lib/zodiac';
import { periodOf, readYear, recentYears } from './model';
import {
  ANIMAL_LABEL, ELEMENT_LABEL, YEAR_ELEMENT_LABEL, YEAR_TITLE,
} from './labels';

/** What a style writes about an animal, in the screen's language: names, birth years, the lucky colour (null when the answer has none) and the match. */
export function animalView(animal, t, yearCount = 6) {
  return {
    ...animal,
    name: t(ANIMAL_LABEL[animal.id]),
    born: t('Born in {{years}}', { years: recentYears(animal.years, yearCount) }),
    elementName: t(ELEMENT_LABEL[animal.element]),
    elementLine: t('{{element}} element', { element: t(ELEMENT_LABEL[animal.element]) }),
    colorName: animal.luckyColor ? t(COLOR_LABEL[animal.luckyColor]) : null,
    colorHex: animal.luckyColor ? COLOR_HEX[animal.luckyColor] : null,
    matchName: animal.compatible ? t(ANIMAL_LABEL[animal.compatible]) : null,
  };
}

/**
 * The heading of a screen, which says whether the reading is for the day or for the year: `title` and, after it, `detail` (the player's date, or the
 * name of the year, "Year of the Fire Goat").
 */
export function readingOf(result, today, t) {
  const { year: chineseYear } = readYear(result);
  if (periodOf(result) === 'daily') return { period: 'daily', chineseYear, title: t('Daily Chinese horoscope'), detail: shortDate(today, t) };
  const { year, animal, element } = readYear(result);
  return {
    period: 'yearly',
    chineseYear,
    title: year ? t('Chinese horoscope {{year}}', { year }) : t('Yearly Chinese horoscope'),
    detail: animal && element ? t(YEAR_TITLE[animal], { element: t(YEAR_ELEMENT_LABEL[element]) }) : '',
  };
}

export const headingOf = ({ title, detail }) => (detail ? `${title} · ${detail}` : title);
