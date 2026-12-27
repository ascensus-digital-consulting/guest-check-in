import { describe, expect, it } from 'vitest';
import {
  checkInvariant,
  checkPostcondition,
  checkPrecondition,
  InvariantViolationError,
  PostconditionViolationError,
  PreconditionViolationError,
} from './index';

describe('checkPrecondition', () => {
  it('accepts a condition that holds', () => {
    expect(() => {
      checkPrecondition(true, 'caller must supply a valid value');
    }).not.toThrow();
  });

  it('throws PreconditionViolationError when the caller breaks the clause', () => {
    expect(() => {
      checkPrecondition(false, 'caller must supply a valid value');
    }).toThrow(PreconditionViolationError);
  });
});

describe('checkPostcondition', () => {
  it('accepts a condition that holds', () => {
    expect(() => {
      checkPostcondition(true, 'result must keep the accepted identifier');
    }).not.toThrow();
  });

  it('throws PostconditionViolationError when the callee breaks the clause', () => {
    expect(() => {
      checkPostcondition(false, 'result must keep the accepted identifier');
    }).toThrow(PostconditionViolationError);
  });
});

describe('checkInvariant', () => {
  it('accepts a condition that holds', () => {
    expect(() => {
      checkInvariant(true, 'text must remain non-empty');
    }).not.toThrow();
  });

  it('throws InvariantViolationError when the invariant does not hold', () => {
    expect(() => {
      checkInvariant(false, 'text must remain non-empty');
    }).toThrow(InvariantViolationError);
  });
});

describe('clause narrowing', () => {
  it('narrows a value after a successful precondition check', () => {
    const value: string | undefined = 'accepted';

    checkPrecondition(value !== undefined, 'value must already be accepted');

    const length: number = value.length;
    expect(length).toBe(8);
  });
});
