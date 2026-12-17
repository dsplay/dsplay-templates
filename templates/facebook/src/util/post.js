// What a post is, in plain data: the text, the metrics, the numbers (spec facebook-neo, sections 5 and 7).
import plainText from './text';

/** Sum of every `reactions.*` value: unknown reaction types count too. */
export function reactionsTotal(reactions) {
  if (!reactions || typeof reactions !== 'object') {
    return 0;
  }
  return Object.keys(reactions).reduce((sum, key) => {
    const n = Number(reactions[key]);
    return Number.isFinite(n) && n > 0 ? sum + n : sum;
  }, 0);
}

const positive = (value) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
};

/**
 * The metrics of a post in priority order (the LAST one falls first when there is no room):
 * reactions, comments, shares. Zero or missing ones are not listed (no "0").
 * @returns {{ kind: 'reactions' | 'comments' | 'shares', value: number }[]}
 */
export function metricsOf(post) {
  const list = [
    { kind: 'reactions', value: Math.floor(reactionsTotal(post && post.reactions)) },
    { kind: 'comments', value: positive(post && post.comments) },
    { kind: 'shares', value: positive(post && post.shares) },
  ];
  return list.filter((metric) => metric.value > 0);
}

const SUFFIX = {
  en: { k: 'K', m: 'M', space: '' },
  pt: { k: 'mil', m: 'mi', space: ' ' },
  es: { k: 'mil', m: 'M', space: ' ' },
  it: { k: 'mila', m: 'Mln', space: ' ' },
  de: { k: 'Tsd.', m: 'Mio.', space: ' ' },
  nl: { k: 'K', m: 'mln.', space: ' ' },
};

export function languageOf(locale) {
  const [lng] = String(locale || 'en').toLowerCase().split(/[_-]/);
  return SUFFIX[lng] ? lng : 'en';
}

function decimal(value, lng) {
  const text = String(Math.round(value * 10) / 10);
  return lng === 'en' ? text : text.replace('.', ',');
}

/** 9.999 stays whole; from 10.000 on: "12.3K" (en), "12,3 mil" (pt, es), "12,3 Tsd." (de)... Millions: "1,2 mi", "1.2M". */
export function formatCount(value, locale) {
  const n = Math.floor(Number(value) || 0);
  const lng = languageOf(locale);
  const words = SUFFIX[lng];
  if (n < 10000) {
    return String(n);
  }
  if (n < 1000000) {
    return `${decimal(n / 1000, lng)}${words.space}${words.k}`;
  }
  return `${decimal(n / 1000000, lng)}${words.space}${words.m}`;
}

/** The domain of a link ("exemplo.com") for the text of a post. */
export function domainOf(url) {
  const host = String(url).replace(/^https?:\/\//i, '').split(/[/?#]/)[0].replace(/^www\./i, '');
  return host;
}

const TOKEN = /(https?:\/\/[^\s]+)|(#[^\s#.,;:!?()]+)|(@[^\s@.,;:!?()]+)|((?:\+\d{1,3}\s?)?(?:\(\d{2}\)\s?)?\d[\d\s.-]{7,16}\d)/g;

/**
 * Splits a text into parts to highlight: { type: 'text' | 'hashtag' | 'mention' | 'phone' | 'link', text, shown }.
 * Never markup, never a link that is clickable: the screen is plain text.
 */
export function tokenize(text) {
  const parts = [];
  const source = String(text || '');
  let last = 0;
  let match = TOKEN.exec(source);
  while (match) {
    if (match.index > last) {
      parts.push({ type: 'text', text: source.slice(last, match.index), shown: source.slice(last, match.index) });
    }
    let type = 'link';
    if (match[2]) {
      type = 'hashtag';
    } else if (match[3]) {
      type = 'mention';
    } else if (match[4]) {
      type = 'phone';
    }
    let word = match[0];
    let trailing = '';
    if (type === 'link') {
      // sentence punctuation right after a link is not part of it
      const cut = /[.,;:!?)]+$/.exec(word);
      if (cut) {
        trailing = cut[0];
        word = word.slice(0, word.length - trailing.length);
      }
    }
    parts.push({ type, text: word, shown: type === 'link' ? `${domainOf(word)}/…` : word });
    if (trailing) {
      parts.push({ type: 'text', text: trailing, shown: trailing });
    }
    last = match.index + match[0].length;
    match = TOKEN.exec(source);
  }
  TOKEN.lastIndex = 0;
  if (last < source.length) {
    parts.push({ type: 'text', text: source.slice(last), shown: source.slice(last) });
  }
  return parts;
}

/** What is actually written on screen for the text (links reduced to the domain), as one plain string. */
export function shownText(text) {
  return tokenize(text).map((part) => part.shown).join('');
}

/** The post text as plain text (HTML entities decoded, whitespace collapsed). */
export function cleanText(value) {
  return plainText(value);
}

/** The picture of a media item (largest first) or ''. */
export function pictureOf(media) {
  const urls = (media && media.urls) || {};
  return urls.lg || urls.md || urls.sm || urls.tb || '';
}

/** Items with a usable picture, at most `max`. A video is a thumbnail with a play sign. */
export function mediaOf(post, max = 5) {
  const list = Array.isArray(post && post.media) ? post.media : [];
  return list
    .map((item) => ({ id: item.id, type: item.type === 'video' ? 'video' : 'image', src: pictureOf(item) }))
    .filter((item) => item.src)
    .slice(0, max);
}
