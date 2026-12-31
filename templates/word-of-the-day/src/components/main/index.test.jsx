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
  it('shows today\'s word with its pronunciation, meaning and example, under its language', () => {
    const result = exampleResult();
    player.media = { result, duration: 15000 };
    const { container } = renderMain();
    const [day] = result.days;
    expect(screen.getByText(day.word)).toBeInTheDocument();
    expect(screen.getByText(`${day.pron} · ${day.cls}`)).toBeInTheDocument();
    expect(screen.getByText(day.meaning)).toBeInTheDocument();
    expect(screen.getByText(`“${day.example}”`)).toBeInTheDocument();
    expect(screen.getByText('Portuguese')).toBeInTheDocument();
    expect(container.querySelector('.board__translation')).toBeNull();
    expect(container.querySelector('.board__bar-fill').style.animationDuration).toBe('15000ms');
  });

  it('turns to the next word at midnight while on screen', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 0, 1, 23, 59, 50));
    player.media = { result: { days: [{ date: '2026-01-01', word: 'First', meaning: 'm' }, { date: '2026-01-02', word: 'Second', meaning: 'm' }] }, duration: 15000 };
    renderMain();
    expect(screen.getByText('First')).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(60000); });
    expect(screen.getByText('Second')).toBeInTheDocument();
  });

  it('says so when there is no word', () => {
    player.media = { result: { days: [] }, duration: 15000 };
    renderMain();
    expect(screen.getByText('No word available')).toBeInTheDocument();
  });
});
