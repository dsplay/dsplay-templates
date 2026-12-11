// Splits the text of a post into plain text and the pieces that get a highlight (spec twitter-neo, section 2).
// Always returns data, never markup: the components render the pieces as React nodes.

const PIECE = /(https?:\/\/[^\s]+)|(#[^\s#@.,;:!?()]+)|(@[A-Za-z0-9_]+)|(\+?\d[\d\s().-]{6,}\d)/g;

/** "exemplo.com/…": only the domain, with an ellipsis when the link has a path. One line. */
export function linkLabel(url) {
  const rest = String(url).replace(/^https?:\/\//i, '');
  const authority = rest.split(/[/?#]/)[0];
  const path = rest.slice(authority.length);
  const host = authority.replace(/^www\./i, '');
  return /[^/]/.test(path) ? `${host}/…` : host;
}

/** @returns {{ type: 'text' | 'tag' | 'mention' | 'phone' | 'link', text: string }[]} `text` is what is shown. */
export function segmentsOf(value) {
  const text = String(value == null ? '' : value);
  const out = [];
  let last = 0;
  Array.from(text.matchAll(PIECE)).forEach((match) => {
    const [whole, url, tag, mention, phone] = match;
    // a trailing dot/comma/parenthesis is punctuation of the sentence, not of the link
    const clean = url ? whole.replace(/[.,;:!?)]+$/, '') : whole;
    if (match.index > last) {
      out.push({ type: 'text', text: text.slice(last, match.index) });
    }
    let type = 'phone';
    let shown = clean;
    if (url) {
      type = 'link';
      shown = linkLabel(clean);
    } else if (tag) {
      type = 'tag';
    } else if (mention) {
      type = 'mention';
    } else if (phone && phone.replace(/\D/g, '').length < 8) {
      type = 'text';
    }
    out.push({ type, text: shown });
    last = match.index + clean.length;
  });
  if (last < text.length) {
    out.push({ type: 'text', text: text.slice(last) });
  }
  return out;
}

/** The text as shown (links shortened): used to size the font. */
export const shownText = (segments) => segments.map((s) => s.text).join('');

/** Up to two initials of a name, for the avatar when the picture is missing. */
export function initialsOf(name) {
  const words = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!words.length) {
    return '';
  }
  const pick = (w) => Array.from(w)[0].toUpperCase();
  return (words.length === 1 ? pick(words[0]) : pick(words[0]) + pick(words[words.length - 1]));
}
