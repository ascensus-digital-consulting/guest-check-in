import { Empty } from '@internal/empty';
import { describe, expect, it } from 'vitest';
import {
  maybeFromNullish,
  maybeToNull,
  maybeToUndefined,
  MaybeKind,
  None,
  Some,
} from './index';

describe('maybeFromNullish', () => {
  it('converts null and undefined to None', () => {
    expect(maybeFromNullish(null)).toEqual({ kind: MaybeKind.None });
    expect(maybeFromNullish(undefined)).toEqual({ kind: MaybeKind.None });
  });

  it('keeps empty string, zero, and false as present values', () => {
    expect(maybeFromNullish(Empty)).toEqual({
      kind: MaybeKind.Some,
      value: Empty,
    });
    expect(maybeFromNullish(0)).toEqual({ kind: MaybeKind.Some, value: 0 });
    expect(maybeFromNullish(false)).toEqual({
      kind: MaybeKind.Some,
      value: false,
    });
  });

  it('wraps any other present value', () => {
    expect(maybeFromNullish('Ada')).toEqual({
      kind: MaybeKind.Some,
      value: 'Ada',
    });
  });
});

describe('maybeToUndefined', () => {
  it('returns the present value', () => {
    expect(maybeToUndefined(Some('Ada'))).toBe('Ada');
  });

  it('returns undefined for None', () => {
    expect(maybeToUndefined(None())).toBeUndefined();
  });
});

describe('maybeToNull', () => {
  it('returns the present value', () => {
    expect(maybeToNull(Some('Ada'))).toBe('Ada');
  });

  it('returns null for None', () => {
    expect(maybeToNull(None())).toBeNull();
  });
});
