import { describe, it, expect } from 'vitest';
import {
  compact, initials, mediaOf, shortLink, tokenize, trailingHashtags, withoutTrailing,
} from './post';

const types = (text) => tokenize(text).map((t) => `${t.type}:${t.value}`);

describe('tokenize', () => {
  it('finds hashtags, mentions, links and phones', () => {
    expect(types('Hi @frank see https://example.com/menu, call +55 (11) 91234-5678 #latte')).toEqual([
      'text:Hi ', 'mention:@frank', 'text: see ', 'link:https://example.com/menu', 'text:, call ',
      'phone:+55 (11) 91234-5678', 'text: ', 'hashtag:#latte',
    ]);
  });

  it('keeps the sentence punctuation out of links and mentions', () => {
    expect(types('Visit https://a.com/x. Thanks @me.')).toEqual([
      'text:Visit ', 'link:https://a.com/x', 'text:. Thanks ', 'mention:@me', 'text:.',
    ]);
  });

  it('does not take a short number for a phone', () => {
    expect(tokenize('open from 10 to 12').every((t) => t.type === 'text')).toBe(true);
  });

  it('is empty-safe', () => {
    expect(tokenize(undefined)).toEqual([]);
  });
});

describe('closing hashtags', () => {
  const tokens = tokenize('Great coffee today #latte #brew');

  it('counts only the hashtags that close the caption', () => {
    expect(trailingHashtags(tokens)).toBe(2);
    expect(trailingHashtags(tokenize('#one in the middle then text'))).toBe(0);
  });

  it('drops them from the end, whole, with the blanks', () => {
    expect(withoutTrailing(tokens, 1).map((t) => t.value).join('')).toBe('Great coffee today #latte');
    expect(withoutTrailing(tokens, 2).map((t) => t.value).join('')).toBe('Great coffee today');
    expect(withoutTrailing(tokens, 0)).toBe(tokens);
  });
});

describe('shortLink', () => {
  it('shows the domain, with an ellipsis when there is a path', () => {
    expect(shortLink('https://www.example.com/menu/x?y=1')).toBe('example.com/…');
    expect(shortLink('https://example.com')).toBe('example.com');
    expect(shortLink('https://example.com/')).toBe('example.com');
  });
});

describe('mediaOf', () => {
  it('lists the usable media and flags videos', () => {
    const post = { media: [{ type: 'image', urls: { md: 'a.jpg' } }, { type: 'video', urls: { tb: 't.jpg' } }, { type: 'image', urls: {} }] };
    expect(mediaOf(post)).toEqual([{ src: 'a.jpg', video: false }, { src: 't.jpg', video: true }]);
    expect(mediaOf({})).toEqual([]);
  });
});

describe('compact / initials', () => {
  it('shortens big numbers with the decimal of the language', () => {
    expect(compact(950, 'en')).toBe('950');
    expect(compact(1234, 'en')).toBe('1.2K');
    expect(compact(1234, 'pt')).toBe('1,2K');
    expect(compact(2500000, 'en')).toBe('2.5M');
    expect(compact('x', 'en')).toBe('');
  });

  it('takes up to two initials', () => {
    expect(initials('The Daily Grind Cafe')).toBe('TC');
    expect(initials('cafe')).toBe('C');
    expect(initials('')).toBe('');
  });
});
