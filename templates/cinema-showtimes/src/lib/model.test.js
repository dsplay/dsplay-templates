import { describe, it, expect } from 'vitest';
import {
  readCinema, maxPerPageOf, layoutOf, pagesOf, pageOf,
} from './model';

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

describe('paging', () => {
  it('lists up to four films on a landscape page and two on the others', () => {
    expect(maxPerPageOf('landscape')).toBe(4);
    expect(maxPerPageOf('square')).toBe(2);
    expect([[1080, 1920], [720, 1280], [480, 800], [412, 960], [768, 1024]].map(([w, h]) => maxPerPageOf('portrait', w, h))).toEqual([3, 3, 3, 3, 2]);
  });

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

  it('fits the count to the room in a zone or a bar and always shows at least one film', () => {
    expect([[1920, 540], [1920, 480]].map(([w, h]) => maxPerPageOf('landscape', w, h))).toEqual([2, 2]);
    expect([[1920, 240], [1920, 120], [1920, 81], [1920, 56]].map(([w, h]) => maxPerPageOf('landscape', w, h))).toEqual([1, 3, 5, 7]);
    expect([[240, 1920], [120, 1920], [81, 1920], [56, 1920]].map(([w, h]) => maxPerPageOf('portrait', w, h))).toEqual([5, 8, 8, 8]);
  });

  it('spreads the films evenly over the pages, turns the page on each play and wraps', () => {
    const six = [1, 2, 3, 4, 5, 6].map((n) => film(n));
    expect(pagesOf(6, 4)).toBe(2);
    expect(pageOf(six, 0, 4).films.map((f) => f.id)).toEqual(['1', '2', '3']);
    expect(pageOf(six, 1, 4).films.map((f) => f.id)).toEqual(['4', '5', '6']);
    expect(pageOf(six, 2, 4).index).toBe(0);
    expect(pageOf(six, -1, 4).index).toBe(1);
    const five = six.slice(0, 5);
    expect(pageOf(five, 2, 2).films.map((f) => f.id)).toEqual(['5']);
    expect(pageOf([], 4, 3)).toMatchObject({ index: 0, pages: 1, films: [] });
    expect(pageOf(five, undefined, 2).index).toBe(0);
  });
});
