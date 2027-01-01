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
  it('shows the caption of the date with the credit of the source', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2027, 0, 1, 12));
    player.media = { result: exampleResult(), duration: 20000 };
    renderMain();
    expect(screen.getByText(exampleResult().days[0].title)).toBeInTheDocument();
    expect(screen.getByText('The Metropolitan Museum of Art · public domain')).toBeInTheDocument();
  });

  it('says there is nothing when no day has an image', () => {
    player.media = { result: { days: [{ date: '2027-01-01', title: 'A title' }] }, duration: 20000 };
    renderMain();
    expect(screen.getByText('No artwork available')).toBeInTheDocument();
  });
});
