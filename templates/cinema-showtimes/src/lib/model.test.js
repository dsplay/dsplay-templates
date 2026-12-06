import { describe, it, expect } from 'vitest';
import {
  readCinema, maxPerPageOf, layoutOf, pagesOf, pageOf, planPages, pageCapOf, ASSEMBLY_MS, MIN_PAGE_MS,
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

  it('splits the media duration evenly over the pages, after the first one has assembled', () => {
    // 6 films, 4 a page, 30 s: two pages would stay 14 s, three of two films 9.5 s, under their ceiling
    const plan = planPages(6, 4, 30000);
    expect(plan.pages).toBe(3);
    expect(plan.slotMs).toBeCloseTo((30000 - ASSEMBLY_MS) / 3);
    expect(ASSEMBLY_MS + plan.pages * plan.slotMs).toBeCloseTo(30000);
    expect(plan.slotMs).toBeLessThanOrEqual(pageCapOf(2));
  });

  it('keeps the room-sized pages when the time per page is fine, and spreads a little more on a long media', () => {
    // 8 films: two pages of four would stay 14.25 s, over the ceiling; three pages would be 3, 3, 2, so they become four pages of two
    expect(planPages(8, 4, 30000)).toMatchObject({ pages: 4 });
    expect(planPages(8, 4, 20000).pages).toBe(2);
    // films that fit one page are never turned, however long the media
    expect(planPages(3, 4, 12000).pages).toBe(1);
    expect(planPages(3, 4, 60000).pages).toBe(1);
    // 6 films on a minute: the pages go from 2 to 3 (two films each), the time still split evenly; four pages would be 2, 2, 1, 1
    const long = planPages(6, 4, 60000);
    expect(long.pages).toBe(3);
    expect(long.slotMs).toBeCloseTo((60000 - ASSEMBLY_MS) / 3);
  });

  it('never spreads films into uneven pages: four films on a screen of two stay two pages of two', () => {
    const plan = planPages(4, 2, 30000);
    expect(plan.pages).toBe(2);
    expect([0, 1].map((i) => pageOf([1, 2, 3, 4], i, plan.pages).films.length)).toEqual([2, 2]);
    // 5 films, 2 a page: the room needs 3 pages and no more even split exists, so the page just stays longer
    expect(planPages(5, 2, 60000).pages).toBe(3);
  });

  it('never makes a page shorter than the minimum unless the films need it, and always shows every film', () => {
    expect(planPages(12, 4, 30000).slotMs).toBeGreaterThanOrEqual(MIN_PAGE_MS);
    // twelve films, 4 a page, a 10 s media: three pages are all that can be shown, each shorter than the minimum
    const tight = planPages(12, 4, 10000);
    expect(tight.pages).toBe(3);
    expect(tight.slotMs).toBeLessThan(MIN_PAGE_MS);
    expect(planPages(5, 4, undefined).pages).toBeGreaterThanOrEqual(2);
    expect(planPages(0, 4, 30000)).toMatchObject({ pages: 1 });
  });
});
