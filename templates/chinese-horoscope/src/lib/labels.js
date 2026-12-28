// The English text of every name the answer refers to by id; `t(LABEL[id])` writes it in the screen's language (src/i18n.js has all six).

export const ANIMAL_LABEL = {
  rat: 'Rat',
  ox: 'Ox',
  tiger: 'Tiger',
  rabbit: 'Rabbit',
  dragon: 'Dragon',
  snake: 'Snake',
  horse: 'Horse',
  goat: 'Goat',
  monkey: 'Monkey',
  rooster: 'Rooster',
  dog: 'Dog',
  pig: 'Pig',
};

export const ELEMENT_LABEL = {
  wood: 'Wood',
  fire: 'Fire',
  earth: 'Earth',
  metal: 'Metal',
  water: 'Water',
};

/** An element as it is written inside the name of a year, where some languages need another form ("de Bois", "d’Eau"). */
export const YEAR_ELEMENT_LABEL = {
  wood: 'Wood (year)',
  fire: 'Fire (year)',
  earth: 'Earth (year)',
  metal: 'Metal (year)',
  water: 'Water (year)',
};

export const YEAR_TITLE = {
  rat: 'Year of the {{element}} Rat',
  ox: 'Year of the {{element}} Ox',
  tiger: 'Year of the {{element}} Tiger',
  rabbit: 'Year of the {{element}} Rabbit',
  dragon: 'Year of the {{element}} Dragon',
  snake: 'Year of the {{element}} Snake',
  horse: 'Year of the {{element}} Horse',
  goat: 'Year of the {{element}} Goat',
  monkey: 'Year of the {{element}} Monkey',
  rooster: 'Year of the {{element}} Rooster',
  dog: 'Year of the {{element}} Dog',
  pig: 'Year of the {{element}} Pig',
};

export const BIRTH_NOTE = 'Born in January or February? You may belong to the previous animal.';
export const SHORT_BIRTH_NOTE = 'January or February birthday? Maybe the previous animal.';
