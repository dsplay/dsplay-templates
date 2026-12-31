import {
  describe, it, expect, afterEach, vi,
} from 'vitest';
import {
  render, screen, cleanup, act,
} from '@testing-library/react';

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
  it('shows today\'s quote with its author, under its theme', () => {
    const result = exampleResult();
    player.media = { result, duration: 15000 };
    const { container } = renderMain();
    expect(screen.getByText(result.days[0].text)).toBeInTheDocument();
    expect(screen.getByText(`— ${result.days[0].author}`)).toBeInTheDocument();
    expect(screen.getByText('Persistence')).toBeInTheDocument();
    expect(container.querySelector('.board__bar-fill').style.animationDuration).toBe('15000ms');
  });

  it('turns to the next quote at midnight while on screen', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 0, 1, 23, 59, 50));
    player.media = { result: { days: [{ date: '2026-01-01', text: 'First' }, { date: '2026-01-02', text: 'Second' }] }, duration: 15000 };
    renderMain();
    expect(screen.getByText('First')).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(60000); });
    expect(screen.getByText('Second')).toBeInTheDocument();
  });

  it('says so when there is no quote', () => {
    player.media = { result: { days: [] }, duration: 15000 };
    renderMain();
    expect(screen.getByText('No quote available')).toBeInTheDocument();
  });
});
