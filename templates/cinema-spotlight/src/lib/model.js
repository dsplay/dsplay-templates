/**
 * What the player gateway answers for a Cinema showtimes media (`cinema-showtimes/2`): the films now playing in a city, each with the page where its tickets are sold, and the logos the
 * screen wears. Read defensively: a field that is missing or of the wrong kind becomes a neutral value, and a film with no title is dropped. The screen never throws on a half-filled answer.
 */

const text = (value) => (typeof value === 'string' && value.trim() ? value.trim() : '');
const color = (value) => (/^#[0-9a-f]{3,8}$/i.test(text(value)) ? value : '');
const url = (value) => (/^https?:\/\//i.test(text(value)) ? text(value) : '');

/** A premiere date (YYYY-MM-DD) as a short day and month in the screen's language, e.g. "17 dez"; empty when there is none. */
export const premiereLabel = (premiere, language) => {
  const date = premiere ? new Date(`${premiere}T12:00:00`) : null;
  return date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString(language || 'en', { day: 'numeric', month: 'short' }) : '';
};

const readFilm = (raw) => {
  const title = text(raw && raw.title);
  if (!title) return null;
  return {
    id: text(raw.id) || title,
    title,
    poster: url(raw.poster),
    banner: url(raw.banner),
    genres: Array.isArray(raw.genres) ? raw.genres.map(text).filter(Boolean) : [],
    rating: text(raw.rating),
    ratingColor: color(raw.ratingColor),
    durationMin: Number.isFinite(raw.durationMin) && raw.durationMin > 0 ? raw.durationMin : 0,
    ticketUrl: url(raw.ticketUrl),
    comingSoon: raw.comingSoon === true,
    premiere: /^\d{4}-\d{2}-\d{2}$/.test(text(raw.premiere)) ? text(raw.premiere) : '',
    synopsis: text(raw.synopsis),
    cast: Array.isArray(raw.cast) ? raw.cast.map(text).filter(Boolean).slice(0, 5) : [],
  };
};

/** A brand as the answer gives it: a name, a logo (a white mark) and the color of the plate it is drawn on; null when it has neither a name nor a logo. */
const readBrand = (raw) => {
  const brand = raw && typeof raw === 'object' ? raw : {};
  const name = text(brand.name);
  const logo = url(brand.logo);
  if (!name && !logo) return null;
  return { name, logo, color: color(brand.color) || '#000000' };
};

/** The answer as the screen uses it: the city, the films, the cinema chain and the ticket seller, the seller only when it is not the chain itself. */
export function readCinema(result) {
  const data = result && typeof result === 'object' ? result : {};
  const chain = readBrand(data.chain);
  const seller = readBrand(data.ticketSite);
  const sellerIsChain = chain && seller && chain.name && chain.name.toLowerCase() === seller.name.toLowerCase();
  const films = (Array.isArray(data.films) ? data.films : []).map(readFilm).filter(Boolean);
  return {
    cityName: text(data.city && data.city.name),
    chain,
    ticketSite: sellerIsChain ? null : seller,
    films,
    comingSoon: films.length > 0 && films.every((film) => film.comingSoon),
  };
}

/**
 * The layout a screen gets, chosen from its proportions (width / height): `cards` for the usual screens, `wide` for a zone (3:1 to 7:1: the header becomes a column at the left and the film in a row), `stack` for the portrait screens (the poster on top, the text below), `strip` for a thin horizontal bar (7:1 and thinner: one line, no QR code) and `tall` for a vertical bar (1:4 and thinner: the poster of the film on screen).
 */
export function layoutOf(w, h) {
  const ratio = w / h;
  if (ratio >= 7) return 'strip';
  if (ratio >= 2.3) return 'wide';
  if (ratio <= 0.25) return 'tall';
  if (ratio < 0.8) return 'stack';
  return 'cards';
}

// What is spent before the first page is readable: the fonts, the first layout and the posters (the title settles about 300 ms after the fonts).
export const ASSEMBLY_MS = 1500;
// Kept at the end of the media for its last film: the player counts the media's duration from when it starts showing it, and the page loads before the template's own clock starts, so without a reserve
// the last film is cut short by the time the load took.
export const END_RESERVE_MS = 2500;
// One film is on screen at a time and is read in at least this long.
export const SPOTLIGHT_MIN_MS = 5000;

/**
 * The films a spotlight media shows and how long each stays: one film a page, every page the same time. The films come most important first, so when the duration cannot give each of them
 * `SPOTLIGHT_MIN_MS` (after the `ASSEMBLY_MS` spent assembling the first page) the least important are left out instead of flashing by.
 */
export function planSpotlight(films, durationMs) {
  const total = Number.isFinite(durationMs) && durationMs > 0 ? durationMs : 30000;
  const usable = Math.max(total - ASSEMBLY_MS - END_RESERVE_MS, SPOTLIGHT_MIN_MS);
  const shown = films.slice(0, Math.max(1, Math.min(films.length, Math.floor(usable / SPOTLIGHT_MIN_MS))));
  return { films: shown, slotMs: usable / Math.max(1, shown.length) };
}
