import { describe, expect, it } from 'vitest';
import {
  chainMaybe,
  mapMaybe,
  matchMaybe,
  MaybeKind,
  None,
  Some,
  type Maybe,
} from './index';

const increment = (value: number): number => value + 1;
const double = (value: number): number => value * 2;
const asSome = (value: number): Maybe<number> => Some(value);
const evenOrNone = (value: number): Maybe<number> =>
  value % 2 === 0 ? Some(value) : None();
const positiveOrNone = (value: number): Maybe<number> =>
  value > 0 ? Some(value) : None();

describe('mapMaybe', () => {
  it('maps a present value', () => {
    expect(mapMaybe(Some(2), increment)).toEqual({
      kind: MaybeKind.Some,
      value: 3,
    });
  });

  it('leaves absence unchanged', () => {
    expect(mapMaybe(None<number>(), increment)).toEqual({
      kind: MaybeKind.None,
    });
  });

  it('obeys the functor identity law', () => {
    const present = Some(4);
    const absent = None<number>();

    expect(mapMaybe(present, (value) => value)).toEqual(present);
    expect(mapMaybe(absent, (value) => value)).toEqual(absent);
  });

  it('obeys the functor composition law', () => {
    const present = Some(3);
    const absent = None<number>();
    const composed = (value: number) => double(increment(value));

    expect(mapMaybe(mapMaybe(present, increment), double)).toEqual(
      mapMaybe(present, composed),
    );
    expect(mapMaybe(mapMaybe(absent, increment), double)).toEqual(
      mapMaybe(absent, composed),
    );
  });
});

describe('chainMaybe', () => {
  it('chains a present value', () => {
    expect(chainMaybe(Some(4), evenOrNone)).toEqual({
      kind: MaybeKind.Some,
      value: 4,
    });
  });

  it('returns None when the chained function returns None', () => {
    expect(chainMaybe(Some(3), evenOrNone)).toEqual({
      kind: MaybeKind.None,
    });
  });

  it('leaves absence unchanged', () => {
    expect(chainMaybe(None<number>(), evenOrNone)).toEqual({
      kind: MaybeKind.None,
    });
  });

  it('obeys the left identity law', () => {
    expect(chainMaybe(Some(5), asSome)).toEqual(asSome(5));
  });

  it('obeys the right identity law', () => {
    const present = Some(5);
    const absent = None<number>();

    expect(chainMaybe(present, Some)).toEqual(present);
    expect(chainMaybe(absent, Some)).toEqual(absent);
  });

  it('obeys associativity', () => {
    const present = Some(4);
    const absent = None<number>();
    const left = (maybe: Maybe<number>) =>
      chainMaybe(chainMaybe(maybe, evenOrNone), positiveOrNone);
    const right = (maybe: Maybe<number>) =>
      chainMaybe(maybe, (value) => chainMaybe(evenOrNone(value), positiveOrNone));

    expect(left(present)).toEqual(right(present));
    expect(left(absent)).toEqual(right(absent));
    expect(left(Some(3))).toEqual(right(Some(3)));
  });
});

describe('matchMaybe', () => {
  it('runs the some branch for a present value', () => {
    expect(
      matchMaybe(Some('Ada'), {
        some: (value) => value,
        none: () => 'missing',
      }),
    ).toBe('Ada');
  });

  it('runs the none branch for absence', () => {
    expect(
      matchMaybe(None<string>(), {
        some: (value) => value,
        none: () => 'missing',
      }),
    ).toBe('missing');
  });
});
