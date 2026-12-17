// Post text and media helpers: no markup is ever built from the post (everything is rendered as React nodes).

const TOKEN = /(https?:\/\/[^\s]+)|(#[^\s#@.,;:!?()"'…]+)|(@[A-Za-z0-9_.]+)|(\+?\d[\d ().-]{6,}\d)/g;

/** Splits a caption in { type: 'text' | 'hashtag' | 'mention' | 'link' | 'phone', value }. */
export function tokenize(text) {
  const source = String(text == null ? '' : text);
  const tokens = [];
  let last = 0;
  TOKEN.lastIndex = 0;
  let match = TOKEN.exec(source);
  while (match) {
    let [value] = match;
    let type = 'hashtag';
    if (match[1]) {
      type = 'link';
      // trailing punctuation belongs to the sentence, not to the link
      const trimmed = value.replace(/[.,;:!?)]+$/, '');
      TOKEN.lastIndex = match.index + trimmed.length;
      value = trimmed;
    } else if (match[3]) {
      type = 'mention';
      value = value.replace(/\.+$/, '');
      TOKEN.lastIndex = match.index + value.length;
    } else if (match[4]) {
      type = 'phone';
      if (value.replace(/\D/g, '').length < 8) {
        type = 'text';
      }
    }
    if (type === 'text') {
      // not a phone number: keep scanning after its first character
      TOKEN.lastIndex = match.index + 1;
    } else {
      if (match.index > last) {
        tokens.push({ type: 'text', value: source.slice(last, match.index) });
      }
      tokens.push({ type, value });
      last = match.index + value.length;
    }
    match = TOKEN.exec(source);
  }
  if (last < source.length) {
    tokens.push({ type: 'text', value: source.slice(last) });
  }
  return tokens;
}

const blank = (token) => token.type === 'text' && !token.value.trim();

/** How many hashtags close the caption (only blanks between them). */
export function trailingHashtags(tokens) {
  let count = 0;
  for (let i = tokens.length - 1; i >= 0; i -= 1) {
    if (tokens[i].type === 'hashtag') {
      count += 1;
    } else if (!blank(tokens[i])) {
      break;
    }
  }
  return count;
}

/** The caption without its last `n` hashtags (and the blanks left behind). */
export function withoutTrailing(tokens, n) {
  if (n <= 0) {
    return tokens;
  }
  let removed = 0;
  let end = tokens.length;
  while (end > 0 && removed < n) {
    const token = tokens[end - 1];
    if (token.type === 'hashtag') {
      removed += 1;
      end -= 1;
    } else if (blank(token)) {
      end -= 1;
    } else {
      break;
    }
  }
  const kept = tokens.slice(0, end);
  const lastToken = kept[kept.length - 1];
  if (lastToken && lastToken.type === 'text') {
    kept[kept.length - 1] = { type: 'text', value: lastToken.value.replace(/\s+$/, '') };
  }
  return kept;
}

/** "example.com/…" for a link: the domain only, one line. */
export function shortLink(url) {
  const bare = String(url).replace(/^https?:\/\//i, '');
  const [host, ...rest] = bare.split(/(?=[/?#])/);
  const more = rest.join('');
  return more && more !== '/' ? `${host.replace(/^www\./i, '')}/…` : host.replace(/^www\./i, '');
}

/** Images and videos of a post: [{ src, video }] (the video is shown by its thumbnail). */
export function mediaOf(post) {
  const list = post && Array.isArray(post.media) ? post.media : [];
  return list
    .map((item) => {
      const urls = (item && item.urls) || {};
      return { src: urls.md || urls.lg || urls.sm || urls.tb || '', video: item && item.type === 'video' };
    })
    .filter((item) => item.src);
}

/** 1234 -> "1,2K" (decimal comma for the languages that use it). */
export function compact(value, lng) {
  const n = Number(value);
  if (!Number.isFinite(n)) {
    return '';
  }
  const comma = ['pt', 'es', 'it', 'de', 'nl', 'fr'].indexOf(lng) >= 0 ? ',' : '.';
  const fmt = (v, unit) => `${(Math.round(v * 10) / 10).toString().replace('.', comma)}${unit}`;
  if (n >= 1000000) {
    return fmt(n / 1000000, 'M');
  }
  if (n >= 1000) {
    return fmt(n / 1000, 'K');
  }
  return String(Math.round(n));
}

/** Up to two initials for the avatar fallback. */
export function initials(name) {
  const words = String(name == null ? '' : name).trim().split(/\s+/).filter(Boolean);
  if (!words.length) {
    return '';
  }
  const letters = words.length === 1 ? [words[0][0]] : [words[0][0], words[words.length - 1][0]];
  return letters.join('').toUpperCase();
}
