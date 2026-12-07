// Pagination (M-011 §0.10): more cities than fit on a page are shown one page at a time. Balanced: every page gets
// ceil(n / pages) cities, in the order of the CMS (5 -> 3+2, 6 -> 3+3, 7 -> 4+3, 8 -> 4+4), so no page has a lone clock.
export const PAGE_FADE_MS = 800;
export const DEFAULT_ZONES_PER_PAGE = 4;
export const DEFAULT_PAGE_INTERVAL = 20; // seconds: the longest a page stays (the cap)
export const MIN_PAGE_INTERVAL = 5;
export const MAX_PAGE_INTERVAL = 120;

/**
 * @param {number} value
 * @returns {number} zones per page, 1-4 (anything else: 4)
 */
export function zonesPerPage(value) {
  return Number.isInteger(value) && value >= 1 && value <= 4 ? value : DEFAULT_ZONES_PER_PAGE;
}

/**
 * @param {number} value seconds
 * @returns {number} the longest a page may stay, 5-120 s (below/above: clamped; not a number: 20)
 */
export function pageInterval(value) {
  if (!Number.isFinite(value)) return DEFAULT_PAGE_INTERVAL;
  return Math.min(MAX_PAGE_INTERVAL, Math.max(MIN_PAGE_INTERVAL, value));
}

// Kept out of the share: the page loads before the template's clock starts, so without it the last page is cut short.
export const END_RESERVE_MS = 2500;

/**
 * How long each page stays (fade included), so the pages share the media's duration, less `END_RESERVE_MS`, equally: the media's duration is cut in
 * whole turns of all the pages, as few as keep every page under the cap. 60 s and 2 pages with a 20 s cap: 2 turns, 14.4 s each;
 * 25 s: one turn, 11.25 s each. Without a usable duration (or one page) the cap itself.
 * @param {number} durationMs the media's duration
 * @param {number} pageCount
 * @param {number} capSeconds
 * @returns {number} ms per page
 */
export function pagePeriodMs(durationMs, pageCount, capSeconds) {
  const cap = capSeconds * 1000;
  if (!Number.isFinite(durationMs) || durationMs <= 0 || pageCount < 2) return cap;
  const usable = Math.max(durationMs - END_RESERVE_MS, 0);
  const turns = Math.max(1, Math.ceil(usable / (pageCount * cap)));
  return usable / (pageCount * turns);
}

/**
 * @template T
 * @param {T[]} items
 * @param {number} perPage
 * @returns {T[][]} the pages (one page, not paginated, when everything fits)
 */
export default function paginate(items, perPage) {
  if (items.length <= perPage) return [items];
  const pages = Math.ceil(items.length / perPage);
  const size = Math.ceil(items.length / pages);
  return Array.from({ length: pages }, (_, i) => items.slice(i * size, (i + 1) * size)).filter((p) => p.length);
}
