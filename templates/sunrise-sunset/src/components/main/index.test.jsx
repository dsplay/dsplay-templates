import {
  describe, it, expect, afterEach, vi,
} from 'vitest';
import { act, render, screen, cleanup } from '@testing-library/react';

vi.mock('@dsplay/react-template-utils', async () => (await import('../../test-support/mock-utils')).mockUtils());

import { I18nextProvider } from 'react-i18next';
import i18n from '../../i18n';
import { player } from '../../test-support/mock-utils';
import { exampleResult } from '../../test-support/fixture';
import Main from '.';

const renderMain = () => render(<I18nextProvider i18n={i18n}><Main /></I18nextProvider>);

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('Main', () => {
  it('shows the place, the two times and the daylight', () => {
    const result = exampleResult();
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(result.days[0].riseAt + 3600000);
    player.media = { result, duration: 15000 };
    const { container } = renderMain();
    expect(screen.getByText('Sun today')).toBeInTheDocument();
    expect(screen.getByText('07:54')).toBeInTheDocument();
    expect(screen.getByText('17:24')).toBeInTheDocument();
    expect(container.querySelector('.length')).toHaveTextContent(/9 h 30 min of daylight/);
    expect(container.querySelector('.length').textContent).toMatch(/\d/);
    expect(screen.getByText('LISBOA')).toBeInTheDocument();
    expect(container.querySelector('.card__inner--on')).toHaveTextContent('17:24');
    expect(container.querySelector('.board__bar-fill').style.animationDuration).toBe('15000ms');
  });

  it('moves the clock and the sun while the media stays on screen', () => {
    const result = exampleResult();
    vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] });
    vi.setSystemTime(result.days[0].riseAt + 3600000);
    player.media = { result, duration: 3 * 3600000 };
    const { container } = renderMain();
    const clock = () => container.querySelector('.clock');
    expect(clock()).toHaveTextContent('08:54');
    const spot = () => `${clock().style.left} ${clock().style.top}`;
    const before = spot();
    act(() => { vi.advanceTimersByTime(2 * 3600000 + 60000); });
    expect(clock()).toHaveTextContent('10:55');
    expect(spot()).not.toBe(before);
    expect(container.querySelector('.sun__body')).not.toBeNull();
  });

  it('credits Google Maps only for a place Google named', () => {
    const result = { ...exampleResult(), placeSource: 'google' };
    player.media = { result, duration: 15000 };
    renderMain();
    const credit = screen.getByText('Google Maps');
    expect(credit).toHaveAttribute('translate', 'no');
    cleanup();
    player.media = { result: exampleResult(), duration: 15000 };
    renderMain();
    expect(screen.queryByText('Google Maps')).toBeNull();
  });

  it('says so when there is no day', () => {
    player.media = { result: {}, duration: 15000 };
    renderMain();
    expect(screen.getByText('Sun times unavailable')).toBeInTheDocument();
  });
});
