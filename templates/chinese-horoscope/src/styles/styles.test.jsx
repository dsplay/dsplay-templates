import {
  describe, it, expect, afterEach, vi,
} from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';

vi.mock('@dsplay/react-template-utils', async () => (await import('../test-support/mock-utils')).mockUtils());

import { I18nextProvider } from 'react-i18next';
import i18n from '../i18n';
import { player } from '../test-support/mock-utils';
import { pickSigns } from '@horoscope/lib/model';
import { plateOf } from '@horoscope/lib/layout';
import { exampleResult } from '../test-support/fixture';
import { readAnimals } from '../lib/model';
import { readingOf } from '../lib/view';
import { ANIMAL_LABEL } from '../lib/labels';
import { STYLES, CMS_TYPE, DEFAULT_STYLE } from '../styles';

// every style is imported by its folder, whichever one the build bundles
const MODULES = import.meta.glob('./*/index.jsx', { eager: true });

const SIZES = {
  landscape: [1920, 1080],
  portrait: [1080, 1920],
  square: [1080, 1080],
  'h-banner': [1920, 300],
  'v-banner': [300, 1920],
};

// the screens a banner is tried on, from the shortest strip (4:1) to a very long one
const BANNER_SIZES = [[1920, 480], [1920, 300], [3000, 300], [480, 1920], [300, 1920], [300, 3000]];

const all = readAnimals(exampleResult());
const yearly = { ...exampleResult(), period: 'yearly' };
const draw = (module, animals, result = exampleResult()) => render(
  <I18nextProvider i18n={i18n}>
    <module.default animals={animals} reading={readingOf(result, new Date(2027, 2, 15), i18n.t.bind(i18n))} screen={2} screens={module.PER_SCREEN === 2 ? 6 : 12} />
  </I18nextProvider>,
);

afterEach(() => {
  cleanup();
  document.documentElement.style.fontSize = '';
  player.format = 'landscape';
  player.w = 1280;
  player.h = 720;
  i18n.changeLanguage('en');
});

describe('the styles of the package', () => {
  it('has a folder, a name and a description for each, all of one CMS type', () => {
    expect(CMS_TYPE).toBe('Chinese Horoscope');
    expect(STYLES).toHaveLength(8);
    expect(STYLES.map((s) => s.name)).toEqual(['Starry Sky', 'Duo', 'Daylight', 'Golden Age', 'Candy', 'Neon Nights', 'Gazette', 'Spectrum']);
    expect(STYLES.find((s) => s.id === DEFAULT_STYLE)).toBeTruthy();
    STYLES.forEach((style) => {
      expect(MODULES[`./${style.id}/index.jsx`], style.id).toBeTruthy();
      expect(style.description.length).toBeGreaterThan(20);
    });
    expect(new Set(STYLES.map((s) => s.id)).size).toBe(STYLES.length);
  });
});

STYLES.forEach(({ id }) => {
  describe(`style ${id}`, () => {
    const module = MODULES[`./${id}/index.jsx`];

    it('exports what the app needs: how many animals a screen and its fonts', () => {
      expect([1, 2]).toContain(module.PER_SCREEN);
      expect(module.FONTS.length).toBeGreaterThan(0);
    });

    Object.entries(SIZES).forEach(([format, [w, h]]) => {
      it(`draws the animal and the notices on a ${format} screen, on the ${format} plate`, () => {
        player.format = format;
        player.w = w;
        player.h = h;
        i18n.changeLanguage('pt');
        const animals = pickSigns(all, 4, module.PER_SCREEN);
        const { container } = draw(module, animals);
        animals.forEach((animal) => {
          expect(screen.getAllByText(i18n.t(ANIMAL_LABEL[animal.id])).length).toBeGreaterThan(0);
          expect(screen.getByText(animal.text)).toBeInTheDocument();
        });
        expect(container.textContent).toContain('Escrito por IA para entretenimento. Não é conselho nem previsão.');
        expect(container.textContent).toContain('animal anterior');
        expect(container.textContent).toContain('Horóscopo chinês do dia');
        const plate = container.querySelector('.stage__plate');
        const expected = plateOf(format, w, h);
        expect(expected.kind).toBe(format);
        expect(plate.style.width).toBe(`${expected.w / 10}rem`);
        expect(plate.style.height).toBe(`${expected.h / 10}rem`);
        // the plate is scaled to the screen by the root font size
        expect(document.documentElement.style.fontSize).toBe(`${Math.min(w / expected.w, h / expected.h) * 10}px`);
      });
    });

    BANNER_SIZES.forEach(([w, h]) => {
      it(`fills a ${w} x ${h} strip with a plate of its own shape, whatever the language`, () => {
        player.format = w > h ? 'h-banner' : 'v-banner';
        player.w = w;
        player.h = h;
        ['pt', 'de'].forEach((lng) => {
          i18n.changeLanguage(lng);
          const animals = pickSigns(all, 4, module.PER_SCREEN);
          const { container, unmount } = draw(module, animals);
          const plate = container.querySelector('.stage__plate');
          const expected = plateOf(player.format, w, h);
          expect(plate.style.width).toBe(`${expected.w / 10}rem`);
          expect(plate.style.height).toBe(`${expected.h / 10}rem`);
          expect(container.querySelector('.stage').className).toContain(`stage--${player.format}`);
          animals.forEach((animal) => expect(screen.getByText(animal.text)).toBeInTheDocument());
          expect(container.textContent).not.toMatch(/undefined|null|NaN|{{/);
          unmount();
        });
      });
    });

    it('shrinks a very long text to fit its box instead of letting it run over', () => {
      const [animal] = pickSigns(all, 4, 1);
      const short = draw(module, pickSigns(all, 4, module.PER_SCREEN));
      const sizeOf = (container) => parseFloat(container.querySelector('[style*="max-height"]').style.fontSize);
      const normal = sizeOf(short.container);
      cleanup();
      const longSigns = pickSigns(all, 4, module.PER_SCREEN).map((s) => ({ ...s, text: `${animal.text} `.repeat(8).trim() }));
      const long = draw(module, longSigns);
      expect(sizeOf(long.container)).toBeLessThan(normal);
      expect(long.container.querySelector('[style*="max-height"]').style.overflow).toBe('hidden');
    });

    it('leaves out what the answer does not have, without a crash', () => {
      const bare = pickSigns(all, 4, module.PER_SCREEN).map((s) => ({
        ...s, keyword: '', years: [], luckyNumber: null, luckyColor: null, colorName: null, compatible: null,
      }));
      const { container } = draw(module, bare);
      expect(container.querySelector('.stage__plate')).not.toBeNull();
      expect(container.textContent).not.toMatch(/undefined|null|NaN/);
    });

    it('says that a yearly reading is yearly, with the name of the year, on every format', () => {
      Object.entries(SIZES).forEach(([format, [w, h]]) => {
        player.format = format;
        player.w = w;
        player.h = h;
        i18n.changeLanguage('en');
        const { container, unmount } = draw(module, pickSigns(all, 7, module.PER_SCREEN), yearly);
        expect(container.textContent, format).toContain('Chinese horoscope 2027');
        expect(container.textContent, format).toContain('Year of the Fire Goat');
        unmount();
      });
    });

    it('speaks every language of the template', () => {
      ['en', 'pt', 'es', 'fr', 'de', 'it'].forEach((lng) => {
        i18n.changeLanguage(lng);
        const { container, unmount } = draw(module, pickSigns(all, 0, module.PER_SCREEN));
        expect(container.textContent).not.toMatch(/undefined|{{/);
        unmount();
      });
    });
  });
});
