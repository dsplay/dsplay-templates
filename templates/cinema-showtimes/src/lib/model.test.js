import { describe, it, expect } from 'vitest';
import {
  readCinema, perPageOf, pagesOf, pageOf, dayAndMonth, weekdayOf, visibleSessions,
} from './model';

const film = (n, extra = {}) => ({
  id: String(n), title: `Film ${n}`, sessions: [{ time: '20:00', tags: ['Dublado'] }], ...extra,
});

describe('readCinema', () => {
  it('reads a full answer', () => {
    const cinema = readCinema({
      theater: { name: 'Cine X', city: 'São Paulo' },
      day: '2026-12-04',
      isToday: true,
      films: [film(1, { rating: '12 anos', ratingColor: '#EC1D25', durationMin: 120, genres: ['Ação'] })],
    });
    expect(cinema.theaterName).toBe('Cine X');
    expect(cinema.films[0]).toMatchObject({ rating: '12 anos', ratingColor: '#EC1D25', durationMin: 120, genres: ['Ação'] });
  });

  it('survives an empty or broken answer', () => {
    expect(readCinema(undefined).films).toEqual([]);
    expect(readCinema({ films: 'x', theater: 5, day: 'soon' })).toMatchObject({ films: [], theaterName: '', day: '' });
  });

  it('drops a film with no title or no session, and a session with no time', () => {
    const cinema = readCinema({ films: [film(1, { title: '' }), film(2, { sessions: [] }), film(3, { sessions: [{ time: '' }, { time: '18:00' }] })] });
    expect(cinema.films.map((f) => f.title)).toEqual(['Film 3']);
    expect(cinema.films[0].sessions).toEqual([{ time: '18:00', tags: [] }]);
  });

  it('ignores a rating color that is not a hex color', () => {
    expect(readCinema({ films: [film(1, { ratingColor: 'red; x' })] }).films[0].ratingColor).toBe('');
  });
});

describe('paging', () => {
  it('lists three films on a landscape page and two on the others', () => {
    expect(perPageOf('landscape')).toBe(3);
    expect(perPageOf('portrait')).toBe(2);
    expect(perPageOf('square')).toBe(2);
  });

  it('turns the page on each play and wraps', () => {
    const films = [1, 2, 3, 4, 5].map((n) => film(n));
    expect(pagesOf(5, 2)).toBe(3);
    expect(pageOf(films, 0, 2).films.map((f) => f.id)).toEqual(['1', '2']);
    expect(pageOf(films, 2, 2).films.map((f) => f.id)).toEqual(['5']);
    expect(pageOf(films, 3, 2)).toMatchObject({ index: 0, pages: 3 });
    expect(pageOf(films, -1, 2).index).toBe(2);
    expect(pageOf([], 4, 3)).toMatchObject({ index: 0, pages: 1, films: [] });
    expect(pageOf(films, undefined, 2).index).toBe(0);
  });
});

describe('dates', () => {
  it('formats the day without Intl and finds its weekday in UTC', () => {
    expect(dayAndMonth('2026-12-04')).toBe('04/12');
    expect(dayAndMonth('')).toBe('');
    expect(weekdayOf('2026-12-04')).toBe(5);
    expect(weekdayOf('2026-12-06')).toBe(0);
  });
});

describe('visibleSessions', () => {
  it('keeps the first sessions and counts the rest', () => {
    const sessions = [1, 2, 3, 4, 5].map((n) => ({ time: `1${n}:00`, tags: [] }));
    expect(visibleSessions(sessions, 3)).toEqual({ shown: sessions.slice(0, 3), more: 2 });
    expect(visibleSessions(sessions, 9).more).toBe(0);
  });
});
