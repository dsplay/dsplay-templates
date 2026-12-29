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
  it('shows the tip of this play with its detail, under its theme', () => {
    const result = exampleResult();
    const tip = result.tips[1];
    player.media = { result, iteration: 1, duration: 15000 };
    const { container } = renderMain();
    expect(screen.getByText(tip.tip)).toBeInTheDocument();
    expect(screen.getByText(tip.detail)).toBeInTheDocument();
    expect(screen.getByText('Protective equipment')).toBeInTheDocument();
    expect(container.querySelector('.board__bar-fill').style.animationDuration).toBe('15000ms');
  });

  it('says so when there is no tip', () => {
    player.media = { result: { tips: [] }, iteration: 0, duration: 15000 };
    renderMain();
    expect(screen.getByText('No tip available')).toBeInTheDocument();
  });
});
