import {
  describe, it, expect, afterEach, vi,
} from 'vitest';
import { act, render, screen, cleanup } from '@testing-library/react';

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
  it('shows each city at its own time and keeps it moving', () => {
    at(Date.UTC(2027, 0, 1, 12, 5));
    player.media = exampleMedia();
    player.config = { locale: 'pt_BR' };
    const { container } = renderMain();
    expect(screen.getByText('Tokyo')).toBeInTheDocument();
    const times = () => Array.from(container.querySelectorAll('.time'), (el) => el.textContent);
    expect(times()).toContain('21:05');
    act(() => { vi.advanceTimersByTime(61000); });
    expect(times()).toContain('21:06');
  });

  it('takes turns on a strip that cannot show every city', () => {
    at(Date.UTC(2027, 0, 1, 12, 5));
    window.innerWidth = 1920;
    window.innerHeight = 200;
    player.media = exampleMedia();
    player.config = { locale: 'pt_BR' };
    player.template = {};
    const { container } = renderMain();
    const names = () => Array.from(container.querySelectorAll('.name'), (el) => el.textContent);
    expect(names()).toEqual(['São Paulo', 'New York']);
    act(() => { vi.advanceTimersByTime(6000); });
    expect(names()).toEqual(['London', 'Tokyo']);
    window.innerWidth = 1024;
    window.innerHeight = 768;
  });
});
