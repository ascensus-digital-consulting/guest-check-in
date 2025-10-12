// charToNumber.test.ts
import { describe, it, expect } from 'vitest';
import { charToNumber, toISODate } from './utils';

describe('charToNumber', () => {
  it('throws if input is not exactly one character', () => {
    expect(() => charToNumber('')).toThrow(/single character/i);
    expect(() => charToNumber('12')).toThrow(/single character/i);
  });

  it('returns numeric value for digits 0-9', () => {
    expect(charToNumber('0')).toBe(0);
    expect(charToNumber('5')).toBe(5);
    expect(charToNumber('9')).toBe(9);
  });

  it('maps uppercase letters A-Z to 10-35', () => {
    expect(charToNumber('A')).toBe(10);
    expect(charToNumber('B')).toBe(11);
    expect(charToNumber('Z')).toBe(35);
  });

  it('maps lowercase letters a-z to 10-35', () => {
    expect(charToNumber('a')).toBe(10);
    expect(charToNumber('b')).toBe(11);
    expect(charToNumber('z')).toBe(35);
  });

  it('falls back to Unicode code unit for non-alnum symbols', () => {
    expect(charToNumber('$')).toBe('$'.charCodeAt(0)); // 36
    expect(charToNumber(' ')).toBe(' '.charCodeAt(0)); // 32
    expect(charToNumber('\n')).toBe('\n'.charCodeAt(0));
  });

  it('returns code unit for non-ASCII letters (not A-Z/a-z)', () => {
    expect(charToNumber('é')).toBe('é'.charCodeAt(0));
  });

  it('returns first UTF-16 code unit for emoji/surrogates', () => {
    // Note: function uses charCodeAt(0), not codePointAt.
    expect(charToNumber('💯')).toBe('💯'.charCodeAt(0));
  });
});

describe('toISODate', () => {
  it('formats yyMMdd correctly within the same century', () => {
    expect(toISODate('250101')).toBe('2025-01-01');
    expect(toISODate('991231')).toBe('1999-12-31'); // depending on current date context
  });

  it('handles two-digit years near pivot correctly', () => {
    // These expectations depend on the current year pivot logic within date-fns
    // e.g. if the current year is 2025, '00' → 2000, '99' → 1999
    const result = toISODate('000101');
    expect(result).toMatch(/20\d\d-01-01/); // usually 2000-01-01
  });

  it('pads months and days correctly', () => {
    expect(toISODate('250305')).toBe('2025-03-05');
    expect(toISODate('990909')).toBe('1999-09-09');
  });

  it('handles leap-year dates', () => {
    expect(toISODate('240229')).toBe('2024-02-29');
  });

  it('throws or produces invalid date for malformed input', () => {
    expect(() => toISODate('')).toThrow();
    expect(() => toISODate('abc123')).toThrow();
    expect(() => toISODate('250132')).toThrow(); // invalid day
    expect(() => toISODate('251399')).toThrow(); // invalid month
  });

  it('parses earliest and latest possible yyMMdd values', () => {
    expect(toISODate('000101')).toBe('2000-01-01');
    expect(toISODate('991231')).toBe('1999-12-31');
  });
});
