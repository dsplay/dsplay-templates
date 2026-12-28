// The traditional characters of the animals, the elements and the Chinese year. Decoration only: everything they say is also written in the screen's language.

export const ANIMAL_HANZI = {
  rat: '鼠', ox: '牛', tiger: '虎', rabbit: '兔', dragon: '龍', snake: '蛇', horse: '馬', goat: '羊', monkey: '猴', rooster: '雞', dog: '狗', pig: '豬',
};

export const ELEMENT_HANZI = {
  wood: '木', fire: '火', earth: '土', metal: '金', water: '水',
};

const STEMS = '甲乙丙丁戊己庚辛壬癸';
const BRANCHES = '子丑寅卯辰巳午未申酉戌亥';

/** The sexagenary name of a Chinese year, "丙午年" for 2026 (4 CE was the first year of a cycle); empty without a year. */
export const ganzhiOf = (year) => (year ? `${STEMS[(year - 4) % 10]}${BRANCHES[(year - 4) % 12]}年` : '');
