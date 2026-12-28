import { Empty } from '@internal/empty';
import { describe, expect, it } from 'vitest';
import {
  checkInvariant,
  checkPostcondition,
  checkPrecondition,
  InvariantViolationError,
  PostconditionViolationError,
  PreconditionViolationError,
} from './index';

function isPositive(value: number): boolean {
  return value > 0;
}

describe('checkPrecondition', () => {
  it('accepts a value that satisfies the predicate', () => {
    expect(() => {
      checkPrecondition(1, isPositive, 'caller must supply a valid value');
    }).not.toThrow();
  });

  it('throws PreconditionViolationError when the caller breaks the clause', () => {
    expect(() => {
      checkPrecondition(0, isPositive, 'caller must supply a valid value');
    }).toThrow(PreconditionViolationError);
  });

  it('applies the predicate to the supplied value', () => {
    const seen: number[] = [];

    checkPrecondition(
      500,
      (value) => {
        seen.push(value);
        return isPositive(value);
      },
      'caller must supply a valid value',
    );

    expect(seen).toEqual([500]);
  });
});

describe('checkPostcondition', () => {
  it('accepts a value that satisfies the predicate', () => {
    expect(() => {
      checkPostcondition(
        1,
        isPositive,
        'result must keep the accepted identifier',
      );
    }).not.toThrow();
  });

  it('throws PostconditionViolationError when the callee breaks the clause', () => {
    expect(() => {
      checkPostcondition(
        0,
        isPositive,
        'result must keep the accepted identifier',
      );
    }).toThrow(PostconditionViolationError);
  });
});

describe('checkInvariant', () => {
  it('accepts a value that satisfies the predicate', () => {
    expect(() => {
      checkInvariant(
        'guest',
        (value) => value.length > 0,
        'text must remain non-empty',
      );
    }).not.toThrow();
  });

  it('throws InvariantViolationError when the invariant does not hold', () => {
    expect(() => {
      checkInvariant(
        Empty,
        (value) => value.length > 0,
        'text must remain non-empty',
      );
    }).toThrow(InvariantViolationError);
  });
});
