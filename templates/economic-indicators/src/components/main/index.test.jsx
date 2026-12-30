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
const only = (...ids) => ({ ...exampleResult(), indicators: exampleResult().indicators.filter((item) => ids.indexOf(item.id) >= 0) });

afterEach(cleanup);

describe('Main', () => {
  it('shows one card per indicator and the source', () => {
    player.media = { result: exampleResult(), duration: 15000 };
    const { container } = renderMain();
    expect(screen.getByText('Economic indicators')).toBeInTheDocument();
    expect(container.querySelectorAll('.card')).toHaveLength(4);
    expect(screen.getByText('Source: Central Bank of Brazil')).toBeInTheDocument();
    expect(container.querySelector('.board__bar-fill').style.animationDuration).toBe('15000ms');
  });

  // the test draws english words with the player's pt_br, so numbers have a comma and the month is in lower case
  it('shows a single indicator large, with its chart', () => {
    player.media = { result: only('ipca'), duration: 15000 };
    const { container } = renderMain();
    expect(screen.getByText('Inflation (IPCA)')).toBeInTheDocument();
    expect(container.querySelector('.big__value').textContent).toBe('0,36%');
    expect(screen.getByText('in november')).toBeInTheDocument();
    expect(container.querySelectorAll('.chart__bar')).toHaveLength(12);
    expect(container.querySelectorAll('.chart__bar--down')).toHaveLength(1);
  });

  it('draws a rate as a line', () => {
    player.media = { result: only('selic'), duration: 15000 };
    const { container } = renderMain();
    expect(container.querySelector('.chart__line')).not.toBeNull();
    expect(container.querySelector('.chart__bar')).toBeNull();
  });

  it('says so when there is no indicator', () => {
    player.media = { result: {}, duration: 15000 };
    renderMain();
    expect(screen.getByText('Indicators unavailable')).toBeInTheDocument();
  });
});
