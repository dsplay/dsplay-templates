// The twelve animals of the Chinese zodiac: order, fixed element, a birth year to count from and the colours of the five elements.

export const ANIMAL_IDS = ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'goat', 'monkey', 'rooster', 'dog', 'pig'];

export const ELEMENTS = ['wood', 'fire', 'earth', 'metal', 'water'];

/** The fixed element of each animal, used when an answer leaves it out. */
export const FIXED_ELEMENT = {
  rat: 'water', ox: 'earth', tiger: 'wood', rabbit: 'wood', dragon: 'earth', snake: 'fire', horse: 'fire', goat: 'earth', monkey: 'metal', rooster: 'metal', dog: 'earth', pig: 'water',
};

/** The accent of each element on a dark background. */
export const ACCENT = {
  wood: '#6fd08a', fire: '#ff8a4c', earth: '#e0b056', metal: '#c3cde0', water: '#6ea8ff',
};

/** The gradient of a tile by element (from, to); `to` is also the accent on a light background. */
export const GRADIENT = {
  wood: ['#9bd67f', '#3f9b62'], fire: ['#ffb347', '#ff6a3d'], earth: ['#e8c077', '#b9812f'], metal: ['#b8c4d9', '#6b7a99'], water: ['#8ad4ff', '#4a6dff'],
};

/** The birth years of an animal up to `until`, the last eight: 1924 was the year of the Rat. */
export function yearsOf(id, until) {
  const first = 1924 + ANIMAL_IDS.indexOf(id);
  const years = [];
  for (let year = first; year <= until; year += 12) years.push(year);
  return years.slice(-8);
}
