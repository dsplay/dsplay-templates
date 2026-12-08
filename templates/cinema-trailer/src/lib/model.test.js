import { describe, it, expect } from 'vitest';
import { premiereLabel, readCinema, layoutOf, pickFilm } from './model';

const film = (n, extra = {}) => ({ id: String(n), title: `Film ${n}`, ...extra });
const ingresso = { name: 'Ingresso.com', logo: 'https://cdn/ingresso.svg', color: '#1f1f1f' };

describe('readCinema', () => {
  it('reads a full answer', () => {
    const cinema = readCinema({
      city: { name: 'São Paulo' },
      chain: { name: 'Cinemark', logo: 'https://cdn/1.svg', color: '#DD0000' },
      ticketSite: ingresso,
      films: [film(1, { rating: '12 anos', ratingColor: '#EC1D25', durationMin: 120, genres: ['Ação'], poster: 'https://p/1.webp', ticketUrl: 'https://t/1' })],
    });
    expect(cinema.cityName).toBe('São Paulo');
    expect(cinema.chain).toEqual({ name: 'Cinemark', logo: 'https://cdn/1.svg', color: '#DD0000' });
    expect(cinema.ticketSite).toEqual(ingresso);
    expect(cinema.films[0]).toMatchObject({ rating: '12 anos', ratingColor: '#EC1D25', durationMin: 120, genres: ['Ação'], poster: 'https://p/1.webp', ticketUrl: 'https://t/1' });
  });

  it('survives an empty or broken answer', () => {
    expect(readCinema(undefined)).toMatchObject({ films: [], chain: null, ticketSite: null, cityName: '' });
    expect(readCinema({ films: 'x', city: 5, chain: 'y', ticketSite: [] })).toMatchObject({ films: [], chain: null, ticketSite: null, cityName: '' });
  });

  it('shows the ticket seller only when it is not the chain itself', () => {
    expect(readCinema({ chain: { name: 'ingresso.com' }, ticketSite: ingresso }).ticketSite).toBeNull();
    expect(readCinema({ ticketSite: ingresso }).ticketSite).toEqual(ingresso);
    expect(readCinema({ chain: { name: 'Cinemark' }, ticketSite: ingresso }).ticketSite).toEqual(ingresso);
  });

  it('drops a film with no title, and ignores a color or a link that is not one', () => {
    const cinema = readCinema({ films: [film(1, { title: '' }), film(2, { ratingColor: 'red; x', poster: 'javascript:alert(1)', ticketUrl: 'file:///x' })] });
    expect(cinema.films.map((f) => f.id)).toEqual(['2']);
    expect(cinema.films[0]).toMatchObject({ ratingColor: '', poster: '', ticketUrl: '' });
    expect(readCinema({ chain: { name: 'X', color: 'blue' } }).chain.color).toBe('#000000');
  });
});

describe('layout', () => {
  it('picks the layout from the proportions of every reference size', () => {
    const layouts = {
      cards: [[1920, 1080], [1366, 768], [1280, 720], [1024, 768], [800, 480], [3840, 2160], [1080, 1080], [1920, 945], [1508, 960]],
      stack: [[1080, 1920], [768, 1024], [720, 1280], [480, 800], [412, 960]],
      wide: [[1920, 540], [1920, 480]],
      strip: [[1920, 240], [1920, 120], [1920, 81], [1920, 56]],
      tall: [[240, 1920], [120, 1920], [81, 1920], [56, 1920]],
    };
    Object.entries(layouts).forEach(([layout, sizes]) => sizes.forEach(([w, h]) => expect([w, h, layoutOf(w, h)]).toEqual([w, h, layout])));
  });
});

describe('trailer', () => {
  const id = 'c6pRE7JfJkY';

  it('reads a YouTube trailer with a well-formed id and nothing else', () => {
    const cinema = readCinema({ films: [
      film(1, { trailer: { provider: 'youtube', id } }),
      film(2, { trailer: { provider: 'dailymotion', id } }),
      film(3, { trailer: { provider: 'youtube', id: 'short' } }),
      film(4, { trailer: 'x' }),
      film(5),
    ] });
    expect(cinema.films.map((f) => f.trailer)).toEqual([{ provider: 'youtube', id }, null, null, null, null]);
  });
});

describe('pickFilm', () => {
  const withTrailer = (n) => film(n, { trailer: { provider: 'youtube', id: `video${String(n).padStart(6, '0')}` } });

  it('takes the films that have a trailer in turn, one per play', () => {
    const films = [withTrailer(1), film(2), withTrailer(3)];
    expect([0, 1, 2, 3].map((iteration) => pickFilm(films, iteration).id)).toEqual(['1', '3', '1', '3']);
  });

  it('turns over every film when none has a trailer, and answers null with no film', () => {
    const films = [film(1), film(2)];
    expect([0, 1, 2].map((iteration) => pickFilm(films, iteration).id)).toEqual(['1', '2', '1']);
    expect(pickFilm([], 0)).toBeNull();
  });

  it('starts at the first film when the iteration is missing or not a number', () => {
    const films = [withTrailer(1), withTrailer(2)];
    expect(pickFilm(films, undefined).id).toBe('1');
    expect(pickFilm(films, -3).id).toBe('1');
    expect(pickFilm(films, 1.9).id).toBe('2');
  });
});

describe('coming soon', () => {
  const soon = { title: 'Soon', comingSoon: true, premiere: '2026-12-17' };

  it('reads the premiere date and flags the films that are not out yet', () => {
    const { films, comingSoon } = readCinema({ films: [soon, { title: 'Out' }] });
    expect(films[0]).toMatchObject({ comingSoon: true, premiere: '2026-12-17' });
    expect(films[1]).toMatchObject({ comingSoon: false, premiere: '' });
    expect(comingSoon).toBe(false);
  });

  it('is a coming-soon screen only when every film is coming', () => {
    expect(readCinema({ films: [soon, { ...soon, title: 'Soon 2' }] }).comingSoon).toBe(true);
    expect(readCinema({ films: [] }).comingSoon).toBe(false);
  });

  it('ignores a premiere that is not a date and writes a short day and month', () => {
    expect(readCinema({ films: [{ title: 'A', premiere: 'soon' }] }).films[0].premiere).toBe('');
    expect(premiereLabel('2026-12-17', 'pt')).toMatch(/17/);
    expect(premiereLabel('', 'pt')).toBe('');
  });
});
