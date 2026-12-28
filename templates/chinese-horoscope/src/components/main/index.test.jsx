import '@testing-library/jest-dom/vitest';
import {
  describe, it, expect, afterEach, vi,
} from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';

vi.mock('@dsplay/react-template-utils', async () => (await import('../../test-support/mock-utils')).mockUtils());

import { I18nextProvider } from 'react-i18next';
import i18n from '../../i18n';
import { player } from '../../test-support/mock-utils';
import { exampleMedia } from '../../test-support/fixture';
import Main from '.';

const show = (media) => {
  player.media = media;
  i18n.changeLanguage('en');
  return render(<I18nextProvider i18n={i18n}><Main /></I18nextProvider>);
};

afterEach(cleanup);

// the build bundles one style; tests run with the default one (Starry Sky)
describe('Main', () => {
  it('shows the animal of this play', () => {
    show({ ...exampleMedia(), iteration: 16 });
    expect(screen.getByRole('heading', { name: 'Dragon' })).toBeInTheDocument();
  });

  it('shows one message when the answer has no usable animal', () => {
    show({ iteration: 0, result: { animals: [] } });
    expect(screen.getByText('No horoscope available')).toBeInTheDocument();
  });

  it('shows the message when there is no answer at all', () => {
    show({});
    expect(screen.getByText('No horoscope available')).toBeInTheDocument();
  });
});
