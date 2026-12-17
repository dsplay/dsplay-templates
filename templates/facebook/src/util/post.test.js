import { describe, it, expect } from 'vitest';
import {
  reactionsTotal, metricsOf, formatCount, tokenize, shownText, mediaOf,
} from './post';
import fitText, { cutAt } from './clamp';
import dateLabel, { parseCreated } from './date';

describe('reactions and metrics', () => {
  it('sums every reaction key, known or not', () => {
    expect(reactionsTotal({ like: 10, love: 5, wow: 1, haha: 2, care: 4, newone: 3 })).toBe(25);
    expect(reactionsTotal(undefined)).toBe(0);
    expect(reactionsTotal({ like: 'x', love: -3 })).toBe(0);
  });

  it('lists reactions, comments, shares in priority order and skips the empty ones', () => {
    expect(metricsOf({ reactions: { like: 2 }, comments: 3, shares: 4 }).map((m) => m.kind)).toEqual(['reactions', 'comments', 'shares']);
    expect(metricsOf({ comments: 3 }).map((m) => m.kind)).toEqual(['comments']);
    expect(metricsOf({})).toEqual([]);
  });

  it('abbreviates from 10.000 on, by language', () => {
    expect(formatCount(9999, 'pt_BR')).toBe('9999');
    expect(formatCount(12300, 'en_US')).toBe('12.3K');
    expect(formatCount(12300, 'pt_BR')).toBe('12,3 mil');
    expect(formatCount(12300, 'de_DE')).toBe('12,3 Tsd.');
    expect(formatCount(2300000, 'de')).toBe('2,3 Mio.');
    expect(formatCount(10000, 'en')).toBe('10K');
  });
});

describe('text highlights', () => {
  it('marks hashtags, mentions, phones and reduces links to the domain', () => {
    const parts = tokenize('Hi @ana see https://www.example.com/a/b?x=1. #tag +55 (21) 98765-4321');
    expect(parts.map((p) => p.type)).toEqual(['text', 'mention', 'text', 'link', 'text', 'text', 'hashtag', 'text', 'phone']);
    expect(shownText('go https://www.example.com/a/b now')).toBe('go example.com/… now');
  });
});

describe('fitText', () => {
  it('keeps a short text at the base size', () => {
    const fit = fitText('Short text', {
      width: 70, height: 30, base: 5, min: 4.5, lines: 5,
    });
    expect(fit.size).toBe(5);
    expect(fit.cut).toBe(false);
  });

  it('cuts a long text at a word with an ellipsis, never on a lonely hashtag', () => {
    const long = `${'word '.repeat(150)}#tag #other`;
    const fit = fitText(long, {
      width: 70, height: 30, base: 5, min: 4.5, lines: 5,
    });
    expect(fit.cut).toBe(true);
    expect(fit.size).toBe(4.5);
    expect(fit.text.endsWith('…')).toBe(true);
    expect(cutAt('aaa bbb #tag', 12)).toBe('aaa bbb…');
  });
});

describe('dates and media', () => {
  it('reads an offset without colon', () => {
    expect(parseCreated('2024-01-20T13:35:03+0000')).not.toBeNull();
    expect(parseCreated('nope')).toBeNull();
    expect(dateLabel('bad', 'pt_BR')).toBe('');
    expect(dateLabel('2024-01-20T12:00:00+00:00', 'en_US', 'short')).toBe('01/20');
    expect(dateLabel('2024-01-20T12:00:00+00:00', 'pt_BR', 'short')).toBe('20/01');
  });

  it('keeps media with a picture, at most five', () => {
    const media = Array.from({ length: 7 }, (_, i) => ({ id: i, type: 'image', urls: { lg: `u${i}` } }));
    expect(mediaOf({ media })).toHaveLength(5);
    expect(mediaOf({ media: [{ id: 1 }] })).toEqual([]);
    expect(mediaOf({ media: [{ id: 1, type: 'video', urls: { tb: 't' } }] })[0].type).toBe('video');
  });
});
