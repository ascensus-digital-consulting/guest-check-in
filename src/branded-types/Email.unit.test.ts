import { InvariantViolationError } from '@internal/design-by-contract';
import { Empty } from '@internal/empty';
import { describe, expect, it } from 'vitest';
import { ensuresEmail, isEmail } from './Email';

describe('isEmail', () => {
  it('accepts a trimmed address', () => {
    expect(isEmail('ada@example.com')).toBe(true);
    expect(isEmail('ada@example.co.uk')).toBe(true);
    expect(isEmail(' ada@example.com ')).toBe(true);
  });

  it('rejects values that are not emails', () => {
    expect(isEmail('not-an-email')).toBe(false);
    expect(isEmail(Empty)).toBe(false);
    expect(isEmail(null)).toBe(false);
  });
});

describe('ensuresEmail', () => {
  it('returns a branded email', () => {
    expect(ensuresEmail(' ada@example.com ')).toBe('ada@example.com');
  });

  it('throws InvariantViolationError when the invariant does not hold', () => {
    expect(() => {
      ensuresEmail('not-an-email');
    }).toThrow(InvariantViolationError);
  });
});
