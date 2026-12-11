import { describe, it, expect } from 'vitest';
import formatDate from './date';

// built from local parts so the test does not depend on the machine's time zone
const created = new Date(2024, 0, 25, 17, 14, 59).toISOString();

describe('formatDate', () => {
  it('uses the pattern of each language, without seconds', () => {
    expect(formatDate(created, 'pt_BR')).toBe('25/01/2024 17:14');
    expect(formatDate(created, 'es')).toBe('25/01/2024 17:14');
    expect(formatDate(created, 'de_DE')).toBe('25.01.2024 17:14');
    expect(formatDate(created, 'nl')).toBe('25-01-2024 17:14');
    expect(formatDate(created, 'en_US')).toBe('01/25/2024 5:14 PM');
  });

  it('falls back to English for a language without a pattern', () => {
    expect(formatDate(created, 'ja')).toBe('01/25/2024 5:14 PM');
    expect(formatDate(created)).toBe('01/25/2024 5:14 PM');
  });

  it('short is the date only', () => {
    expect(formatDate(created, 'pt', true)).toBe('25/01/2024');
  });

  it('is empty when the date is absent or invalid', () => {
    expect(formatDate('', 'pt')).toBe('');
    expect(formatDate('not a date', 'pt')).toBe('');
    expect(formatDate(undefined, 'pt')).toBe('');
  });
});
