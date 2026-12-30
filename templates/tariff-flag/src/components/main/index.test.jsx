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
  it('shows the month flag, that it costs nothing and the source', () => {
    player.media = { result: exampleResult(), duration: 15000 };
    const { container } = renderMain();
    expect(screen.getByText('Green flag')).toBeInTheDocument();
    expect(screen.getByText('December 2026')).toBeInTheDocument();
    expect(screen.getByText('No extra charge on the bill')).toBeInTheDocument();
    expect(screen.getByText('Source: ANEEL')).toBeInTheDocument();
    expect(container.querySelectorAll('.history__month')).toHaveLength(6);
    expect(container.querySelector('.board__bar-fill').style.animationDuration).toBe('15000ms');
  });

  it('shows what a paid flag adds, before taxes', () => {
    player.media = { result: { ...exampleResult(), flag: 'yellow', costPer100kWh: 1.885 }, duration: 15000 };
    renderMain();
    expect(screen.getByText('+ R$ 1,885 per 100 kWh, before taxes')).toBeInTheDocument();
  });

  it('says so when there is no flag', () => {
    player.media = { result: {}, duration: 15000 };
    renderMain();
    expect(screen.getByText('Tariff flag unavailable')).toBeInTheDocument();
  });
});
