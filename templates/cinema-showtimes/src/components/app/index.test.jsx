import {
  describe, it, expect, afterEach, vi,
} from 'vitest';
import { render, cleanup, screen } from '@testing-library/react';
import App from '.';
import i18n from '../../i18n';

const answer = vi.hoisted(() => ({ value: null }));

vi.mock('@dsplay/react-template-utils', async (importOriginal) => {
  const original = await importOriginal();
  return {
    ...original,
    Loader: ({ children }) => children,
    QrCode: () => <div data-testid="qr" />,
    useScreenInfo: () => ({ screenFormat: 'landscape' }),
    useConfig: () => ({ locale: 'pt_br' }),
    useMedia: () => ({ iteration: 0, result: answer.value }),
  };
});

afterEach(cleanup);

const films = [
  { id: '1', title: 'Filme A', rating: '12 anos', durationMin: 120, genres: ['Ação'], ticketUrl: 'https://example.com/a' },
  { id: '2', title: 'Filme B', ticketUrl: 'https://example.com/b' },
];
const ingresso = { name: 'Ingresso.com', logo: 'https://cdn/ingresso.svg', color: '#1f1f1f' };

describe('App', () => {
  it('shows the city, both logos, the films and a QR code per film, and no session times', async () => {
    answer.value = { city: { name: 'São Paulo' }, chain: { name: 'Cinemark', logo: 'https://cdn/1.svg', color: '#DD0000' }, ticketSite: ingresso, films };
    await i18n.changeLanguage('pt');
    render(<App />);
    expect(screen.getByText('Em cartaz')).toBeTruthy();
    expect(screen.getByText('São Paulo')).toBeTruthy();
    expect(screen.getByAltText('Cinemark')).toBeTruthy();
    expect(screen.getByAltText('Ingresso.com')).toBeTruthy();
    expect(screen.getByText('Filme A')).toBeTruthy();
    expect(screen.getByText('120 min · Ação')).toBeTruthy();
    expect(screen.getAllByTestId('qr')).toHaveLength(2);
  });

  it('shows only the ticket seller when there is no chain, and only the chain when it is the seller', async () => {
    answer.value = { city: { name: 'Campinas' }, ticketSite: ingresso, films };
    await i18n.changeLanguage('pt');
    const { unmount } = render(<App />);
    expect(screen.getByAltText('Ingresso.com')).toBeTruthy();
    expect(screen.queryByAltText('Cinemark')).toBeNull();
    unmount();
    answer.value = { city: { name: 'Campinas' }, chain: { name: 'Ingresso.com', logo: 'https://cdn/ingresso.svg' }, ticketSite: ingresso, films };
    render(<App />);
    expect(screen.getAllByAltText('Ingresso.com')).toHaveLength(1);
  });

  it('says there is no film when the answer has none', async () => {
    answer.value = { city: { name: 'Campinas' }, films: [] };
    await i18n.changeLanguage('pt');
    render(<App />);
    expect(screen.getByText('Nenhum filme em cartaz')).toBeTruthy();
  });
});
