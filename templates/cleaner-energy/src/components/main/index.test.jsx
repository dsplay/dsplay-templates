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
    expect(screen.getByText('Cleaner energy')).toBeInTheDocument();
    expect(screen.getByText('South England')).toBeInTheDocument();
    expect(screen.getByText('199 gCO₂/kWh')).toBeInTheDocument();
    expect(screen.getByText('High carbon intensity right now')).toBeInTheDocument();
  });

  it('says so when there is nothing usable', async () => {
    await i18n.changeLanguage('en');
    renderMain({});
    expect(screen.getByText('No data available')).toBeInTheDocument();
  });
});
