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
  it('shows the recipe with its time, servings, ingredients and steps', () => {
    const result = exampleResult();
    player.media = { result, duration: 30000 };
    const { container } = renderMain();
    const day = result.days.find((item) => container.textContent.includes(item.name));
    expect(screen.getByText(`${day.minutes} min · ${day.servings} servings`)).toBeInTheDocument();
    expect(screen.getByText(`• ${day.ingredients[0]}`)).toBeInTheDocument();
    expect(screen.getByText(`1. ${day.steps[0]}`)).toBeInTheDocument();
    expect(container.querySelector('.board__bar-fill').style.animationDuration).toBe('30000ms');
  });

  it('says so when there is no recipe', () => {
    player.media = { result: { days: [] }, duration: 30000 };
    renderMain();
    expect(screen.getByText('No recipe available')).toBeInTheDocument();
  });
});
