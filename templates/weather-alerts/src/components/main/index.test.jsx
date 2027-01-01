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

const renderMain = (result) => {
  player.media = { result, duration: 20000 };
  return render(<I18nextProvider i18n={i18n}><Main /></I18nextProvider>);
};

afterEach(() => cleanup());

describe('Main', () => {
  it('shows the example reading', async () => {
    await i18n.changeLanguage('en');
    renderMain(exampleResult());
    expect(screen.getByText('Rip Current Statement')).toBeInTheDocument();
    expect(screen.getByText('Moderate · until 1 Jan, 1:00 PM')).toBeInTheDocument();
  });

  it('says there is no alert when none is in force', async () => {
    await i18n.changeLanguage('en');
    renderMain({ ...exampleResult(), alerts: [] });
    expect(screen.getByText('No active alerts')).toBeInTheDocument();
    expect(screen.getByText('Checked at 9:30 AM')).toBeInTheDocument();
  });

  it('credits Google only for a city name that came from it', async () => {
    await i18n.changeLanguage('en');
    renderMain({ ...exampleResult(), place: 'Miami' });
    expect(screen.queryByText('Google Maps')).not.toBeInTheDocument();
    cleanup();
    renderMain({ ...exampleResult(), place: 'Miami', placeSource: 'google' });
    expect(screen.getByText('Google Maps')).toBeInTheDocument();
  });

  it('says so when there is nothing usable', async () => {
    await i18n.changeLanguage('en');
    renderMain({});
    expect(screen.getByText('No data available')).toBeInTheDocument();
  });
});
