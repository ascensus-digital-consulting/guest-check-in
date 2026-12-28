import {
  InvariantViolationError,
  PreconditionViolationError,
} from '@internal/design-by-contract';
import { describe, expect, expectTypeOf, it } from 'vitest';
import {
  assertsMillisecond,
  ensuresMillisecond,
  isMillisecond,
  type Millisecond,
} from './index';

describe('isMillisecond', () => {
  it('accepts a positive integer', () => {
    expect(isMillisecond(1)).toBe(true);
    expect(isMillisecond(500)).toBe(true);
  });

  it('rejects values that are not positive integers', () => {
    expect(isMillisecond(0)).toBe(false);
    expect(isMillisecond(-1)).toBe(false);
    expect(isMillisecond(1.5)).toBe(false);
    expect(isMillisecond(Number.NaN)).toBe(false);
    expect(isMillisecond(Number.POSITIVE_INFINITY)).toBe(false);
    expect(isMillisecond('500')).toBe(false);
    expect(isMillisecond(null)).toBe(false);
    expect(isMillisecond(undefined)).toBe(false);
  });
});

describe('ensuresMillisecond', () => {
  it('returns a branded positive integer', () => {
    const value = ensuresMillisecond(500);

    expect(value).toBe(500);
    expectTypeOf(value).toEqualTypeOf<Millisecond>();
  });

  it('throws InvariantViolationError when the invariant does not hold', () => {
    expect(() => {
      ensuresMillisecond(0);
    }).toThrow(InvariantViolationError);

    expect(() => {
      ensuresMillisecond(1.5);
    }).toThrow(InvariantViolationError);

    expect(() => {
      ensuresMillisecond('500');
    }).toThrow(InvariantViolationError);
  });
});

describe('assertsMillisecond', () => {
  it('accepts a claimed Millisecond that still satisfies the invariant', () => {
    const value = ensuresMillisecond(500);

    expect(() => {
      assertsMillisecond(value);
    }).not.toThrow();
  });

  it('throws PreconditionViolationError when a claimed Millisecond breaks the invariant', () => {
    const forged = 0 as Millisecond;

    expect(() => {
      assertsMillisecond(forged);
    }).toThrow(PreconditionViolationError);
  });
});

describe('Millisecond assignability', () => {
  it('is a number, and a raw number is not a Millisecond', () => {
    const value = ensuresMillisecond(500);
    const asNumber: number = value;

    expect(asNumber).toBe(500);
    expectTypeOf<Millisecond>().toMatchTypeOf<number>();
    expectTypeOf<number>().not.toMatchTypeOf<Millisecond>();
  });
});
