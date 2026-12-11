import { describe, it, expect } from 'vitest';
import formatPostDate, { formatShortDate } from './date';

describe('formatPostDate', () => {
  const iso = new Date(2024, 0, 25, 17, 14).toISOString();
  it('day first, month first for en_US, no seconds', () => {
    expect(formatPostDate(iso, 'pt_BR')).toBe('25/01/2024 17:14');
    expect(formatPostDate(iso, 'en_US')).toBe('01/25/2024 17:14');
    expect(formatShortDate(iso, 'pt_BR')).toBe('25/01 17:14');
  });
  it('empty for a missing or invalid date', () => {
    expect(formatPostDate('', 'pt')).toBe('');
    expect(formatPostDate('nope', 'pt')).toBe('');
  });
});
