import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import i18n, { RESOURCES } from './i18n';
import { ANIMAL_IDS, ELEMENTS } from './lib/animals';
import {
  ANIMAL_LABEL, ELEMENT_LABEL, YEAR_ELEMENT_LABEL, YEAR_TITLE,
} from './lib/labels';

const LANGUAGES = ['en', 'pt', 'es', 'fr', 'de', 'it'];

function sourceFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(jsx?)$/.test(name) && !/\.test\./.test(name) && name !== 'i18n.js' ? [path] : [];
  });
}

// comments hold apostrophes that would pair up with the quotes of the code
const code = sourceFiles(resolve(import.meta.dirname)).map((file) => readFileSync(file, 'utf8')).join('\n')
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/\s\/\/ .*$/gm, '');

describe('i18n resources', () => {
  it('gives every language the same keys, none empty, with the same placeholders', () => {
    const keys = Object.keys(RESOURCES.en).sort();
    LANGUAGES.forEach((lng) => {
      expect(Object.keys(RESOURCES[lng]).sort(), lng).toEqual(keys);
      keys.forEach((key) => {
        const placeholders = (text) => [...text.matchAll(/{{(\w+)}}/g)].map((m) => m[1]).sort();
        expect(RESOURCES[lng][key].trim(), `${lng}: ${key}`).not.toBe('');
        expect(placeholders(RESOURCES[lng][key]), `${lng}: ${key}`).toEqual(placeholders(RESOURCES.en[key]));
      });
    });
  });

  it('uses every key it defines', () => {
    const literals = [...code.matchAll(/'((?:[^'\\\n]|\\.)*)'/g)].map((m) => m[1].replace(/\\'/g, "'"));
    Object.keys(RESOURCES.en).forEach((key) => expect(literals, `unused key: ${key}`).toContain(key));
  });

  it('has, in every language, every key the code asks for (its own or the western horoscope\'s)', () => {
    const asked = [...code.matchAll(/\bt\(\s*'((?:[^'\\\n]|\\.)+)'/g)].map((m) => m[1].replace(/\\'/g, "'"));
    LANGUAGES.forEach((lng) => {
      asked.forEach((key) => expect(i18n.getResource(lng, 'translations', key), `${lng}: ${key}`).toBeTruthy());
    });
  });

  it('names every animal, element and year in every language', () => {
    LANGUAGES.forEach((lng) => {
      const keys = [
        ...ANIMAL_IDS.flatMap((id) => [ANIMAL_LABEL[id], YEAR_TITLE[id]]),
        ...ELEMENTS.flatMap((id) => [ELEMENT_LABEL[id], YEAR_ELEMENT_LABEL[id]]),
      ];
      keys.forEach((key) => expect(i18n.getResource(lng, 'translations', key), `${lng}: ${key}`).toBeTruthy());
    });
  });
});
