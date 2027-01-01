import {
  describe, it, expect, afterEach, vi,
} from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';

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
  it('shows the facts of the date one after the other, with the credit of the source', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2027, 0, 1, 12));
    const result = exampleResult();
    player.media = { result, duration: 21000 };
    renderMain();
    const { facts } = result.days[0];
    expect(screen.getByText(facts[0].text).closest('.phase--out').style.animationDelay).toBe('7000ms');
    expect(screen.getByText(facts[1].text).closest('.phase--in').style.animationDelay).toBe('7000ms');
    expect(screen.getByText(facts[2].text).closest('.phase--out')).toBeNull();
    expect(screen.getByText('January 1')).toBeInTheDocument();
    expect(screen.getByText('Source: Wikipedia · CC BY-SA 4.0')).toBeInTheDocument();
  });

  it('never shows another date\'s facts', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2027, 5, 1, 12));
    player.media = { result: { days: [{ date: '2027-01-01', facts: [{ year: 2002, text: 'A fact' }] }] }, duration: 20000 };
    renderMain();
    expect(screen.getByText('No facts available')).toBeInTheDocument();
  });
});
