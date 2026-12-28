import { Empty } from '@internal/empty';
import { describe, expect, it } from 'vitest';
import { MaybeKind, None, Some, type Maybe } from './index';

describe('Some', () => {
  it('preserves a present string', () => {
    expect(Some('Ada')).toEqual({ kind: MaybeKind.Some, value: 'Ada' });
  });

  it('preserves falsy present values', () => {
    expect(Some(0)).toEqual({ kind: MaybeKind.Some, value: 0 });
    expect(Some(false)).toEqual({ kind: MaybeKind.Some, value: false });
    expect(Some(Empty)).toEqual({ kind: MaybeKind.Some, value: Empty });
  });

  it('preserves objects and arrays', () => {
    const objectValue = { name: 'Ada' };
    const arrayValue = [1, 2];

    expect(Some(objectValue)).toEqual({
      kind: MaybeKind.Some,
      value: objectValue,
    });
    expect(Some(arrayValue)).toEqual({
      kind: MaybeKind.Some,
      value: arrayValue,
    });
  });

  it('rejects null and undefined', () => {
    expect(() => Some(null as never)).toThrow(TypeError);
    expect(() => Some(undefined as never)).toThrow(TypeError);
  });
});

describe('None', () => {
  it('has the absent runtime shape', () => {
    expect(None()).toEqual({ kind: MaybeKind.None });
  });

  it('is assignable to Maybe of any present type', () => {
    const absent: Maybe<string> = None();
    const typedAbsent: Maybe<string> = None<string>();

    expect(absent).toEqual({ kind: MaybeKind.None });
    expect(typedAbsent).toEqual({ kind: MaybeKind.None });
  });
});

describe('Maybe discrimination', () => {
  it('narrows value after a Some check', () => {
    const maybe: Maybe<string> = Some('Ada');

    if (maybe.kind === MaybeKind.Some) {
      const value: string = maybe.value;
      expect(value).toBe('Ada');
      return;
    }

    throw new Error('expected Some');
  });
});
