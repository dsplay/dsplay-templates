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

// 30 s, minus 1.5 s of assembling and the 2.5 s reserve kept at the end, shared by 3 pages
const SLOT = (30000 - 1500 - 2500) / 3;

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

  it('keeps the size of a full page for a short one: the missing slots are invisible cards around the films', async () => {
    answer.value = { city: { name: 'Campinas' }, films: films.slice(0, 1) };
    await i18n.changeLanguage('pt');
    const { container } = render(<App />);
    const cards = [...container.querySelectorAll('.main-films > .film')].map((el) => el.classList.contains('film-slot'));
    expect(cards).toEqual([true, false, true]);
  });

  it('says "Em breve" only on a page whose films are all coming, and "Em cartaz" on one that has a film playing', async () => {
    vi.useFakeTimers();
    const playing = (n) => ({ id: `p${n}`, title: `Cartaz ${n}`, ticketUrl: 'https://example.com/p' });
    const soon = (n) => ({ id: `s${n}`, title: `Breve ${n}`, comingSoon: true, premiere: '2026-12-17', ticketUrl: 'https://example.com/s' });
    // 3 a page: [playing, playing, playing], [playing, soon, soon], [soon, soon, soon]
    answer.value = { city: { name: 'Campinas' }, films: [playing(1), playing(2), playing(3), playing(4), soon(1), soon(2), soon(3), soon(4), soon(5)] };
    await i18n.changeLanguage('pt');
    render(<App />);
    const label = () => screen.getByText(/^Em (cartaz|breve)$/).textContent;
    expect(label()).toBe('Em cartaz');
    await act(async () => { vi.advanceTimersByTime(1500 + SLOT + 100); });
    expect(label()).toBe('Em cartaz');
    await act(async () => { vi.advanceTimersByTime(SLOT); });
    expect(label()).toBe('Em breve');
  });

  it('turns the pages by itself, every page the same time, and shows every film in one play', async () => {
    vi.useFakeTimers();
    const eight = Array.from({ length: 8 }, (_, n) => ({ id: String(n), title: `Filme ${n + 1}`, ticketUrl: `https://example.com/${n}` }));
    answer.value = { city: { name: 'Campinas' }, films: eight };
    await i18n.changeLanguage('pt');
    render(<App />);
    const titles = () => screen.queryAllByText(/^Filme \d$/).map((el) => el.textContent);
    // 30 s, 8 films, 3 a page: three pages (3, 3, 2) of 8.7 s each after 1.5 s of assembling and with 2.5 s kept for the end
    expect(titles()).toEqual(['Filme 1', 'Filme 2', 'Filme 3']);
    await act(async () => { vi.advanceTimersByTime(1500 + SLOT - 100); });
    expect(titles()).toEqual(['Filme 1', 'Filme 2', 'Filme 3']);
    await act(async () => { vi.advanceTimersByTime(200); });
    expect(titles()).toEqual(['Filme 4', 'Filme 5', 'Filme 6']);
    await act(async () => { vi.advanceTimersByTime(SLOT); });
    expect(titles()).toEqual(['Filme 7', 'Filme 8']);
    await act(async () => { vi.advanceTimersByTime(60000); });
    expect(titles()).toEqual(['Filme 7', 'Filme 8']);
  });
});
