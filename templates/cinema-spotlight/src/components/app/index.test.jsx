import {
  describe, it, expect, afterEach, vi,
} from 'vitest';
import {
  render, cleanup, screen, act,
} from '@testing-library/react';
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
    useMedia: () => ({ duration: 30000, result: answer.value }),
  };
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const films = [
  { id: '1', title: 'Filme A', rating: '12 anos', durationMin: 120, genres: ['Ação'], ticketUrl: 'https://example.com/a' },
  { id: '2', title: 'Filme B', ticketUrl: 'https://example.com/b' },
];
const ingresso = { name: 'Ingresso.com', logo: 'https://cdn/ingresso.svg', color: '#1f1f1f' };

// 30 s, minus 1.5 s of assembling and the 2.5 s reserve kept at the end, shared by 4 pages
const SLOT = (30000 - 1500 - 2500) / 4;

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
    expect(screen.getByText('120 min')).toBeTruthy();
    expect(screen.getByText('Ação')).toBeTruthy();
    expect(screen.getAllByTestId('qr')).toHaveLength(1);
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

  it('says "Em breve" while a coming film is on screen and "Em cartaz" while a playing one is', async () => {
    vi.useFakeTimers();
    const playing = { id: 'p', title: 'Filme Cartaz', ticketUrl: 'https://example.com/p' };
    const soon = (n) => ({ id: `s${n}`, title: `Filme Breve ${n}`, comingSoon: true, premiere: '2026-12-17', ticketUrl: 'https://example.com/s' });
    answer.value = { city: { name: 'Campinas' }, films: [playing, soon(1), soon(2), soon(3)] };
    await i18n.changeLanguage('pt');
    render(<App />);
    const label = () => screen.getByText(/^Em (cartaz|breve)$/).textContent;
    expect(label()).toBe('Em cartaz');
    await act(async () => { vi.advanceTimersByTime(1500 + SLOT + 100); });
    expect(label()).toBe('Em breve');
  });

  it('shows one film at a time and turns to the next by itself, every film the same time', async () => {
    vi.useFakeTimers();
    const four = Array.from({ length: 4 }, (_, n) => ({ id: String(n), title: `Filme ${n + 1}`, ticketUrl: `https://example.com/${n}` }));
    answer.value = { city: { name: 'Campinas' }, films: four };
    await i18n.changeLanguage('pt');
    render(<App />);
    const titles = () => screen.queryAllByText(/^Filme \d$/).map((el) => el.textContent);
    // 30 s, 4 films: each stays 6.5 s after 1.5 s of assembling, with 2.5 s kept for the end
    expect(titles()).toEqual(['Filme 1']);
    await act(async () => { vi.advanceTimersByTime(1500 + SLOT - 100); });
    expect(titles()).toEqual(['Filme 1']);
    await act(async () => { vi.advanceTimersByTime(200); });
    expect(titles()).toEqual(['Filme 2']);
    await act(async () => { vi.advanceTimersByTime(SLOT); });
    expect(titles()).toEqual(['Filme 3']);
    await act(async () => { vi.advanceTimersByTime(SLOT); });
    expect(titles()).toEqual(['Filme 4']);
    await act(async () => { vi.advanceTimersByTime(60000); });
    expect(titles()).toEqual(['Filme 4']);
  });
});
