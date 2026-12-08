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
 * The layout a screen gets, chosen from its proportions (width / height): `cards` for the usual screens, `wide` for a zone (3:1 to 7:1: the header becomes a column at the left and each film a
 * card in a row), `stack` for the portrait screens (the films in rows, poster at the left), `strip` for a thin horizontal bar (7:1 and thinner: one line, no QR code) and `tall` for a vertical bar (1:4 and thinner: a column of posters).
 */
export function layoutOf(w, h) {
  const ratio = w / h;
  if (ratio >= 7) return 'strip';
  if (ratio >= 2.3) return 'wide';
  if (ratio <= 0.25) return 'tall';
  if (ratio < 0.8) return 'stack';
  return 'cards';
}

const clamp = (value, min, max) => Math.min(max, Math.max(min, Math.floor(value)));

/**
 * The most films a page holds. `cards`: a landscape screen lists three, a square one two (bigger cards). The other layouts fit the count to the room: in `wide` a card takes about 135 units
 * of the shorter side after the 80 of the header, in `strip` a film takes about 400 after 330 of header, in `tall` a poster takes about 130 after 140 of header.
 */
export function maxPerPageOf(screenFormat, w = 1920, h = 1080) {
  const layout = layoutOf(w, h);
  const ratio = w / h;
  if (layout === 'wide') return clamp((ratio * 100 - 80) / 135, 1, 3);
  if (layout === 'strip') return clamp((ratio * 100 - 330) / 400, 1, 8);
  if (layout === 'tall') return clamp((100 / ratio - 140) / 130, 1, 8);
  if (layout === 'stack') return ratio < 0.65 ? 3 : 2;
  return screenFormat === 'landscape' ? 3 : 2;
}

export const pagesOf = (count, maxPerPage) => Math.max(1, Math.ceil(count / maxPerPage));

// What is spent before the first page is readable: the fonts, the first layout and the posters (the title settles about 300 ms after the fonts).
export const ASSEMBLY_MS = 1500;
// Kept at the end of the media for its last page: the player counts the media's duration from when it starts showing it, and the page loads (zip, scripts, React) before the template's own clock starts, so
// without a reserve the last page is cut short by the time the load took. The last page stays its slot plus this, and a slow load eats the reserve instead of the page.
export const END_RESERVE_MS = 2500;
// A page is read in at least this long, whatever the media duration says.
export const MIN_PAGE_MS = 5000;

/**
 * How the media's whole duration is split over its pages, so that every film is shown once per play and every page stays the same time: `slotMs` is the time of each page, the same for all of
 * them, after `ASSEMBLY_MS` has been spent assembling the first and with `END_RESERVE_MS` kept for the end. The pages are as few as the room allows (`maxPerPage` films each, the last ones one film fewer when the count does not divide):
 * a page is never emptied to make it shorter, a screen made for three films never shows two, so a few films on a long media just stay longer. Too many films for the duration still all show, each page shorter.
 */
export function planPages(count, maxPerPage, durationMs) {
  const total = Number.isFinite(durationMs) && durationMs > 0 ? durationMs : 30000;
  const usable = Math.max(total - ASSEMBLY_MS - END_RESERVE_MS, MIN_PAGE_MS);
  const pages = pagesOf(count, maxPerPage);
  return { pages, slotMs: usable / pages };
}

/** The films of page `index` when `films` are spread over `pages` pages: the sizes differ by one film at most (six films over four pages are 2, 2, 1, 1). */
export function pageOf(films, index, pages) {
  const base = Math.floor(films.length / pages);
  const extra = films.length % pages;
  const at = Math.min(Math.max(0, Math.floor(index) || 0), pages - 1);
  const start = at * base + Math.min(at, extra);
  return { index: at, pages, films: films.slice(start, start + base + (at < extra ? 1 : 0)) };
}
