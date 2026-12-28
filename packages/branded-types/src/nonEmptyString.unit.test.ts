import {
  InvariantViolationError,
  PreconditionViolationError,
} from '@internal/design-by-contract';
import { describe, expect, expectTypeOf, it } from 'vitest';
import {
  assertsNonEmptyString,
  ensuresNonEmptyString,
  isNonEmptyString,
  type NonEmptyString,
} from './index';

describe('isNonEmptyString', () => {
  it('accepts a non-empty string', () => {
    expect(isNonEmptyString('a')).toBe(true);
    expect(isNonEmptyString('guest')).toBe(true);
    expect(isNonEmptyString(' guest ')).toBe(true);
  });

  it('rejects values that are not non-empty strings', () => {
    expect(isNonEmptyString('')).toBe(false);
    expect(isNonEmptyString(' ')).toBe(false);
    expect(isNonEmptyString('\t\n')).toBe(false);
    expect(isNonEmptyString(500)).toBe(false);
    expect(isNonEmptyString(null)).toBe(false);
    expect(isNonEmptyString(undefined)).toBe(false);
    expect(isNonEmptyString({})).toBe(false);
  });
});

describe('ensuresNonEmptyString', () => {
  it('returns a branded non-empty string', () => {
    const value = ensuresNonEmptyString(' guest ');

    expect(value).toBe(' guest ');
    expectTypeOf(value).toEqualTypeOf<NonEmptyString>();
  });

  it('throws InvariantViolationError when the invariant does not hold', () => {
    expect(() => {
      ensuresNonEmptyString('');
    }).toThrow(InvariantViolationError);

    expect(() => {
      ensuresNonEmptyString(' ');
    }).toThrow(InvariantViolationError);

    expect(() => {
      ensuresNonEmptyString(500);
    }).toThrow(InvariantViolationError);

    expect(() => {
      ensuresNonEmptyString(null);
    }).toThrow(InvariantViolationError);
  });
});

describe('assertsNonEmptyString', () => {
  it('accepts a claimed NonEmptyString that still satisfies the invariant', () => {
    const value = ensuresNonEmptyString('guest');

    expect(() => {
      assertsNonEmptyString(value);
    }).not.toThrow();
  });

  it('throws PreconditionViolationError when a claimed NonEmptyString breaks the invariant', () => {
    const forged = '' as NonEmptyString;

    expect(() => {
      assertsNonEmptyString(forged);
    }).toThrow(PreconditionViolationError);
  });
});

describe('NonEmptyString assignability', () => {
  it('is a string, and a raw string is not a NonEmptyString', () => {
    const value = ensuresNonEmptyString('guest');
    const asString: string = value;

    expect(asString).toBe('guest');
    expectTypeOf<NonEmptyString>().toMatchTypeOf<string>();
    expectTypeOf<string>().not.toMatchTypeOf<NonEmptyString>();
  });
});
