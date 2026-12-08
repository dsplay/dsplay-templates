import { describe, it, expect } from 'vitest';
import {
  premiereLabel,
  readCinema, maxPerPageOf, layoutOf, pagesOf, pageOf, planPages, ASSEMBLY_MS, END_RESERVE_MS, MIN_PAGE_MS,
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
  it('lists up to three films on a landscape page and two on the others', () => {
    expect(maxPerPageOf('landscape')).toBe(3);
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

  it('spreads the films over the pages so that their sizes differ by one film at most', () => {
    const six = [1, 2, 3, 4, 5, 6].map((n) => film(n));
    expect(pagesOf(6, 4)).toBe(2);
    expect([0, 1].map((i) => pageOf(six, i, 2).films.map((f) => f.id))).toEqual([['1', '2', '3'], ['4', '5', '6']]);
    expect([0, 1, 2, 3].map((i) => pageOf(six, i, 4).films.length)).toEqual([2, 2, 1, 1]);
    expect(pageOf(six, 9, 2).index).toBe(1);
    expect(pageOf(six, -1, 2).index).toBe(0);
    expect(pageOf(six, undefined, 2).index).toBe(0);
    expect(pageOf([], 0, 1)).toMatchObject({ index: 0, pages: 1, films: [] });
  });

  it('splits the media duration evenly over the pages the room needs, after the first one has assembled', () => {
    // 6 films, 3 a page, 30 s: two full pages, never three of two
    const plan = planPages(6, 3, 30000);
    expect(plan.pages).toBe(2);
    expect(plan.slotMs).toBeCloseTo((30000 - ASSEMBLY_MS - END_RESERVE_MS) / 2);
    // the pages end END_RESERVE_MS before the media does: that is the last page's reserve against a slow load
    expect(ASSEMBLY_MS + plan.pages * plan.slotMs + END_RESERVE_MS).toBeCloseTo(30000);
    // films that fit one page are never turned, however long the media
    expect(planPages(3, 4, 12000).pages).toBe(1);
    expect(planPages(3, 4, 60000).pages).toBe(1);
    // a long media keeps the room-sized pages and stays longer on each
    expect(planPages(8, 4, 60000)).toMatchObject({ pages: 2 });
    // four films on a screen of two stay two pages of two; five are 3, 2 (never a lone card first)
    expect(planPages(4, 2, 30000).pages).toBe(2);
    expect([0, 1].map((i) => pageOf([1, 2, 3, 4, 5], i, planPages(5, 3, 30000).pages).films.length)).toEqual([3, 2]);
  });

  it('never makes a page shorter than the minimum unless the films need it, and always shows every film', () => {
    expect(planPages(12, 4, 30000).slotMs).toBeGreaterThanOrEqual(MIN_PAGE_MS);
    // twelve films, 4 a page, a 10 s media: three pages are all that can be shown, each shorter than the minimum
    const tight = planPages(12, 4, 10000);
    expect(tight.pages).toBe(3);
    expect(tight.slotMs).toBeLessThan(MIN_PAGE_MS);
    expect(planPages(5, 4, undefined).pages).toBe(2);
    expect(planPages(0, 4, 30000)).toMatchObject({ pages: 1 });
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
