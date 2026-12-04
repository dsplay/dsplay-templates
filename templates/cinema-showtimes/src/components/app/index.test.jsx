import {
  describe, it, expect, afterEach, vi,
} from 'vitest';
import { render, cleanup, screen } from '@testing-library/react';
import App from '.';
import i18n from '../../i18n';

vi.mock('@dsplay/react-template-utils', async (importOriginal) => {
  const original = await importOriginal();
  return {
    ...original,
    Loader: ({ children }) => children,
    QrCode: () => <div data-testid="qr" />,
    useScreenInfo: () => ({ screenFormat: 'landscape' }),
    useConfig: () => ({ locale: 'pt_br' }),
    useMedia: () => ({
      iteration: 0,
      result: {
        theater: { name: 'Cine X', city: 'São Paulo' },
        day: '2026-12-04',
        isToday: true,
        films: [
          {
            id: '1',
            title: 'Filme A',
            rating: '12 anos',
            ticketUrl: 'https://example.com/a',
            sessions: [{ time: '20:00', tags: ['Dublado'] }, { time: '22:30', tags: [] }],
          },
        ],
      },
    }),
  };
});

afterEach(cleanup);

describe('App', () => {
  it('shows the cinema, the day, the film, its sessions and a QR code', async () => {
    await i18n.changeLanguage('pt');
    render(<App />);
    expect(screen.getByText('Cine X')).toBeTruthy();
    expect(screen.getByText('Hoje · 04/12')).toBeTruthy();
    expect(screen.getByText('Filme A')).toBeTruthy();
    expect(screen.getByText('20:00')).toBeTruthy();
    expect(screen.getByText('Dublado')).toBeTruthy();
    expect(screen.getAllByTestId('qr')).toHaveLength(1);
  });
});
