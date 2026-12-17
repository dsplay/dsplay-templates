import { describe, it, expect } from 'vitest';
import formatCount from './metrics';

describe('formatCount', () => {
  it('shows plain numbers up to 9999 and nothing for missing or zero', () => {
    expect(formatCount(9999, 'en_US')).toBe('9999');
    expect(formatCount(0, 'pt_BR')).toBe('');
    expect(formatCount(undefined, 'pt_BR')).toBe('');
  });

  it('abbreviates per language', () => {
    expect(formatCount(12345, 'pt_BR')).toBe('12,3 mil');
    expect(formatCount(12345, 'en_US')).toBe('12.3K');
    expect(formatCount(12345, 'es')).toBe('12,3 mil');
    expect(formatCount(12345, 'it')).toBe('12,3 mila');
    expect(formatCount(12345, 'de_DE')).toBe('12,3 Tsd.');
    expect(formatCount(12345, 'nl')).toBe('12,3K');
    expect(formatCount(2400000, 'de')).toBe('2,4 Mio.');
    expect(formatCount(2400000, 'xx')).toBe('2.4M');
  });
});
