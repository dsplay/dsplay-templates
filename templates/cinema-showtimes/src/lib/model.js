/**
 * What the player gateway answers for a Cinema showtimes media (`cinema-showtimes/1`), read defensively: a field that is missing or of the wrong
 * kind becomes a neutral value, and a film with no title is dropped. The screen never throws on a half-filled answer.
 */

const text = (value) => (typeof value === 'string' && value.trim() ? value.trim() : '');

const readSession = (raw) => {
  const time = text(raw && raw.time);
  if (!time) return null;
  return {
    time,
    tags: Array.isArray(raw.tags) ? raw.tags.map(text).filter(Boolean) : [],
  };
};

const readFilm = (raw) => {
  const title = text(raw && raw.title);
  if (!title) return null;
  const sessions = (Array.isArray(raw.sessions) ? raw.sessions : []).map(readSession).filter(Boolean);
  if (sessions.length === 0) return null;
  return {
    id: text(raw.id) || title,
    title,
    poster: text(raw.poster),
    banner: text(raw.banner),
    genres: Array.isArray(raw.genres) ? raw.genres.map(text).filter(Boolean) : [],
    rating: text(raw.rating),
    ratingColor: /^#[0-9a-f]{3,8}$/i.test(text(raw.ratingColor)) ? raw.ratingColor : '',
    durationMin: Number.isFinite(raw.durationMin) && raw.durationMin > 0 ? raw.durationMin : 0,
    ticketUrl: text(raw.ticketUrl),
    sessions,
  };
};

/** The answer as the screen uses it: the cinema, the day and the films that have at least one session. */
export function readCinema(result) {
  const data = result && typeof result === 'object' ? result : {};
  const theater = data.theater && typeof data.theater === 'object' ? data.theater : {};
  return {
    theaterName: text(theater.name),
    cityName: text(theater.city),
    day: /^\d{4}-\d{2}-\d{2}$/.test(text(data.day)) ? data.day : '',
    isToday: data.isToday !== false,
    films: (Array.isArray(data.films) ? data.films : []).map(readFilm).filter(Boolean),
  };
}

/** How many films a page holds: the screen's shape decides (a tall screen lists fewer, bigger cards). */
export const perPageOf = (screenFormat) => (screenFormat === 'landscape' ? 3 : 2);

export const pagesOf = (count, perPage) => Math.max(1, Math.ceil(count / perPage));

/** The films of the page this play shows: the page `iteration % pages`, so each play of the media turns the page. */
export function pageOf(films, iteration, perPage) {
  const pages = pagesOf(films.length, perPage);
  const index = (((Number.isFinite(iteration) ? iteration : 0) % pages) + pages) % pages;
  return { index, pages, films: films.slice(index * perPage, index * perPage + perPage) };
}

/** `dd/MM` from `YYYY-MM-DD` (no Intl: the old Android WebView has none). */
export const dayAndMonth = (day) => (day ? `${day.slice(8, 10)}/${day.slice(5, 7)}` : '');

/** The weekday index (0 = Sunday) of `YYYY-MM-DD`, computed in UTC so the player's time zone cannot move it. */
export const weekdayOf = (day) => (day ? new Date(Date.UTC(Number(day.slice(0, 4)), Number(day.slice(5, 7)) - 1, Number(day.slice(8, 10)))).getUTCDay() : 0);

/** The sessions a card lists and how many more there are: a card that lists them all would overflow. */
export function visibleSessions(sessions, max) {
  return { shown: sessions.slice(0, max), more: Math.max(0, sessions.length - max) };
}
