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

afterEach(cleanup);

describe('Main', () => {
  it('shows the question, and the answer only a while later', () => {
    const result = exampleResult();
    player.media = { result, duration: 20000, iteration: 0 };
    const { container } = renderMain();
    expect(screen.getByText(result.riddles[0].question)).toBeInTheDocument();
    const later = screen.getByText(result.riddles[0].answer).closest('.phase--in');
    expect(later.style.animationDelay).toBe('11000ms');
    expect(container.querySelector('.countdown').style.animationDuration).toBe('11000ms');
    expect(container.querySelector('.board__bar-fill').style.animationDuration).toBe('20000ms');
  });

  it('shows the next riddle on the next play', () => {
    const result = exampleResult();
    player.media = { result, duration: 20000, iteration: 3 };
    renderMain();
    expect(screen.getByText(result.riddles[1].question)).toBeInTheDocument();
  });

  it('says so when there is no riddle', () => {
    player.media = { result: { riddles: [] }, duration: 20000 };
    renderMain();
    expect(screen.getByText('No riddle available')).toBeInTheDocument();
  });
});
