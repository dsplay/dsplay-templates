import {
  describe, it, expect, afterEach, vi,
} from 'vitest';
import {
  render, screen, cleanup, act,
} from '@testing-library/react';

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
  it('asks the question with its four options, then reveals the answer and explains it', () => {
    vi.useFakeTimers();
    const result = exampleResult();
    const [question] = result.questions;
    player.media = { result, iteration: 0, duration: 20000 };
    const { container } = renderMain();
    expect(screen.getByText(question.question)).toBeInTheDocument();
    question.options.forEach((option) => expect(screen.getByText(option)).toBeInTheDocument());
    expect(screen.queryByText(question.explanation)).toBeNull();
    act(() => { vi.advanceTimersByTime(11000); });
    expect(screen.getByText(question.explanation)).toBeInTheDocument();
    expect(container.querySelector('.board--revealed .option--right').textContent).toContain(question.options[question.answer]);
  });

  it('says so when there is no question', () => {
    player.media = { result: { questions: [] }, iteration: 0, duration: 20000 };
    renderMain();
    expect(screen.getByText('No question available')).toBeInTheDocument();
  });
});
