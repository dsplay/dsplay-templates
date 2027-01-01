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
    at(Date.UTC(2027, 0, 1, 12, 5));
    window.innerWidth = width;
    window.innerHeight = height;
    player.media = media;
    player.config = { locale: 'pt_BR' };
    player.template = {};
    return renderMain().container;
  };

  it('shows each city at its own time, on the map and under it, and keeps it moving', () => {
    const container = screenOf(1920, 1080);
    expect(texts(container, '.name')).toContain('Tokyo');
    expect(texts(container, '.tag')).toContain('Tokyo 21:05');
    const night = () => container.querySelector('.night').getAttribute('d');
    const before = night();
    act(() => { vi.advanceTimersByTime(61000); });
    expect(texts(container, '.time')).toContain('21:06');
    expect(night()).not.toBe(before);
  });

  it('shows the map alone when the media has no city', () => {
    const container = screenOf(1920, 1080, { duration: 15000 });
    expect(container.querySelector('.map')).toBeInTheDocument();
    expect(texts(container, '.name')).toEqual([]);
  });

  it('takes turns on a strip that cannot show every city', () => {
    const container = screenOf(1920, 200);
    const first = texts(container, '.name');
    expect(first[0]).toBe('São Paulo');
    act(() => { vi.advanceTimersByTime(6000); });
    expect(texts(container, '.name')[0]).not.toBe('São Paulo');
    window.innerWidth = 1024;
    window.innerHeight = 768;
  });
});
