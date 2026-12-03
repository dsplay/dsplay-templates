// The pictures of a post: `media[].urls` has tb / sm / md / lg; the md size is the one the old template used.

const ORDER = ['md', 'lg', 'sm', 'tb'];
export const MAX_SLIDES = 5;

/** Best url of one media entry, '' when there is none. */
export function bestUrl(entry) {
  const urls = (entry && entry.urls) || {};
  const found = ORDER.map((size) => urls[size]).find((u) => typeof u === 'string' && u.trim());
  return found ? found.trim() : '';
}

/** @returns {{ src: string, video: boolean }[]} up to 5 entries with a usable url (no duplicates) */
export function mediaItems(post) {
  const list = Array.isArray(post && post.media) ? post.media : [];
  const items = [];
  list.forEach((entry) => {
    const src = bestUrl(entry);
    if (src && items.length < MAX_SLIDES && !items.some((item) => item.src === src)) {
      items.push({ src, video: Boolean(entry && entry.type === 'video') });
    }
  });
  return items;
}
