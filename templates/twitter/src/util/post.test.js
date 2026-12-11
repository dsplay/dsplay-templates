import { describe, it, expect } from 'vitest';
import { segmentsOf, linkLabel, initialsOf, shownText } from './post';

describe('segmentsOf', () => {
  it('finds hashtags, mentions, links and phones', () => {
    const s = segmentsOf('Hi @ana see #Nova at https://example.com/a/b. Call +55 11 91234-5678');
    expect(s.filter((x) => x.type !== 'text').map((x) => [x.type, x.text])).toEqual([
      ['mention', '@ana'], ['tag', '#Nova'], ['link', 'example.com/…'], ['phone', '+55 11 91234-5678'],
    ]);
    expect(shownText(s)).toContain('example.com/…. Call');
  });

  it('a link without a path shows only the domain', () => {
    expect(linkLabel('https://www.example.com/')).toBe('example.com');
    expect(linkLabel('http://example.com/x?y=1')).toBe('example.com/…');
  });

  it('short digit runs are not phones; empty text is empty', () => {
    expect(segmentsOf('room 1234 5')).toEqual([{ type: 'text', text: 'room 1234 5' }]);
    expect(segmentsOf(undefined)).toEqual([]);
  });

  it('never returns markup: tags stay plain text', () => {
    expect(segmentsOf('<b>x</b>')[0]).toEqual({ type: 'text', text: '<b>x</b>' });
  });

  it('initials', () => {
    expect(initialsOf('Nova Network')).toBe('NN');
    expect(initialsOf('nova')).toBe('N');
    expect(initialsOf('')).toBe('');
  });
});
