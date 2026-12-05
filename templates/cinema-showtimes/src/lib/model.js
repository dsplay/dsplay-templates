/**
 * What the player gateway answers for a Cinema showtimes media (`cinema-showtimes/2`): the films now playing in a city, each with the page where its tickets are sold, and the logos the
 * screen wears. Read defensively: a field that is missing or of the wrong kind becomes a neutral value, and a film with no title is dropped. The screen never throws on a half-filled answer.
 */

const text = (value) => (typeof value === 'string' && value.trim() ? value.trim() : '');
const color = (value) => (/^#[0-9a-f]{3,8}$/i.test(text(value)) ? value : '');
const url = (value) => (/^https?:\/\//i.test(text(value)) ? text(value) : '');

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
  return {
    cityName: text(data.city && data.city.name),
    chain,
    ticketSite: sellerIsChain ? null : seller,
    films: (Array.isArray(data.films) ? data.films : []).map(readFilm).filter(Boolean),
  };
}

/** The most films a page holds: the screen's shape decides (a tall screen lists fewer, bigger cards). */
export const maxPerPageOf = (screenFormat) => (screenFormat === 'landscape' ? 4 : 2);

export const pagesOf = (count, maxPerPage) => Math.max(1, Math.ceil(count / maxPerPage));

/** The films of the page this play shows: the page `iteration % pages`, so each play of the media turns the page. The films are spread evenly (six on a four-wide screen are two pages of three). */
export function pageOf(films, iteration, maxPerPage) {
  const pages = pagesOf(films.length, maxPerPage);
  const perPage = Math.max(1, Math.ceil(films.length / pages));
  const index = (((Number.isFinite(iteration) ? iteration : 0) % pages) + pages) % pages;
  return { index, pages, films: films.slice(index * perPage, index * perPage + perPage) };
}
