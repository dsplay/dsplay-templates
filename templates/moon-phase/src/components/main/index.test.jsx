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
  // the test draws english words with the player's pt_br, so the dates follow the portuguese order
  it('shows the moon of the day and the next four phases', () => {
    player.media = { result: exampleResult(), duration: 15000 };
    const { container } = renderMain();
    expect(screen.getByText('Moon phase')).toBeInTheDocument();
    expect(screen.getByText('Last quarter')).toBeInTheDocument();
    expect(screen.getByText('50% lit')).toBeInTheDocument();
    expect(screen.getByText('30 DE DECEMBER')).toBeInTheDocument();
    expect(container.querySelectorAll('.next__item')).toHaveLength(4);
    expect(container.querySelector('.board__bar-fill').style.animationDuration).toBe('15000ms');
  });

  it('says so when there is no moon', () => {
    player.media = { result: {}, duration: 15000 };
    renderMain();
    expect(screen.getByText('Moon unavailable')).toBeInTheDocument();
  });
});
