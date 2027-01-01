import {
  describe, it, expect, afterEach, vi,
} from 'vitest';
import { act, render, cleanup } from '@testing-library/react';

vi.mock('@dsplay/react-template-utils', async () => (await import('../../test-support/mock-utils')).mockUtils());

import { I18nextProvider } from 'react-i18next';
import i18n from '../../i18n';
import { player } from '../../test-support/mock-utils';
import { exampleMedia } from '../../test-support/fixture';
import Main from '.';

const renderMain = () => render(<I18nextProvider i18n={i18n}><Main /></I18nextProvider>);
const at = (time) => {
  vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] });
  vi.setSystemTime(time);
};

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('Main', () => {
  const texts = (container, selector) => Array.from(container.querySelectorAll(selector), (el) => el.textContent);
  const screenOf = (width, height, media = exampleMedia()) => {
    at(new Date(2027, 7, 14, 23, 59).getTime());
    window.innerWidth = width;
    window.innerHeight = height;
    player.media = media;
    player.config = { locale: 'pt_BR' };
    player.template = {};
    i18n.changeLanguage('pt'); // the App does it, and this renders Main alone
    return renderMain().container;
  };

  it('says how far along the year is and turns the day while on screen', () => {
    const container = screenOf(1920, 1080);
    expect(container.textContent).toContain('Progresso de 2027');
    expect(texts(container, '.info')).toEqual(['Dia 226 de 365 · faltam 139 dias']);
    expect(texts(container, '.card__label')).toEqual(['Agosto', '3º trimestre', 'Semana 32']);
    act(() => { vi.advanceTimersByTime(61000); });
    expect(texts(container, '.info')).toEqual(['Dia 227 de 365 · faltam 138 dias']);
  });

  it('shows only the periods the media asks for', () => {
    const container = screenOf(1920, 1080, { show_month: true, show_quarter: false, show_week: false });
    expect(texts(container, '.card__label')).toEqual(['Agosto']);
  });

  it('is one line on a strip', () => {
    const container = screenOf(1920, 200);
    expect(texts(container, '.strip__year')).toEqual(['2027']);
    expect(container.querySelector('.card')).toBeNull();
    window.innerWidth = 1024;
    window.innerHeight = 768;
  });
});
