import { InvariantViolationError } from '@internal/design-by-contract';
import { Empty } from '@internal/empty';
import { describe, expect, expectTypeOf, it } from 'vitest';
import { ensuresEmail, isEmail, type Email } from './index';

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
    const value = ensuresEmail(' ada@example.com ');

    expect(value).toBe('ada@example.com');
    expectTypeOf(value).toEqualTypeOf<Email>();
  });

  it('throws InvariantViolationError when the invariant does not hold', () => {
    expect(() => {
      ensuresEmail('not-an-email');
    }).toThrow(InvariantViolationError);
  });
});

describe('Email assignability', () => {
  it('is a string, and a raw string is not an Email', () => {
    const value = ensuresEmail('ada@example.com');
    const asString: string = value;

    expect(asString).toBe('ada@example.com');
    expectTypeOf<Email>().toMatchTypeOf<string>();
    expectTypeOf<string>().not.toMatchTypeOf<Email>();
  });
});
