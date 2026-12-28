import { describe, expect, it } from 'vitest';
import {
  chainResult,
  Err,
  mapResult,
  mapResultError,
  matchResult,
  Ok,
  ResultKind,
  type Result,
} from './index';

const increment = (value: number): number => value + 1;
const double = (value: number): number => value * 2;
const asOk = (value: number): Result<number, 'odd'> => Ok(value);
const evenOrErr = (value: number): Result<number, 'odd'> =>
  value % 2 === 0 ? Ok(value) : Err('odd');
const positiveOrErr = (value: number): Result<number, 'nonpositive'> =>
  value > 0 ? Ok(value) : Err('nonpositive');

describe('mapResult', () => {
  it('maps a success value', () => {
    expect(mapResult(Ok(2), increment)).toEqual({
      kind: ResultKind.Ok,
      value: 3,
    });
  });

  it('leaves a failure unchanged', () => {
    expect(mapResult(Err('odd'), increment)).toEqual({
      kind: ResultKind.Err,
      error: 'odd',
    });
  });

  it('obeys the functor identity law', () => {
    const succeeded = Ok(4);
    const failed = Err<'odd'>('odd');

    expect(mapResult(succeeded, (value) => value)).toEqual(succeeded);
    expect(mapResult(failed, (value) => value)).toEqual(failed);
  });

  it('obeys the functor composition law', () => {
    const succeeded = Ok(3);
    const failed = Err<'odd'>('odd');
    const composed = (value: number) => double(increment(value));

    expect(mapResult(mapResult(succeeded, increment), double)).toEqual(
      mapResult(succeeded, composed),
    );
    expect(mapResult(mapResult(failed, increment), double)).toEqual(
      mapResult(failed, composed),
    );
  });
});

describe('mapResultError', () => {
  it('maps a failure value', () => {
    expect(mapResultError(Err('odd'), (error) => error.length)).toEqual({
      kind: ResultKind.Err,
      error: 3,
    });
  });

  it('leaves a success unchanged', () => {
    expect(mapResultError(Ok(2), (error: string) => error.length)).toEqual({
      kind: ResultKind.Ok,
      value: 2,
    });
  });
});

describe('chainResult', () => {
  it('chains a success value', () => {
    expect(chainResult(Ok(4), evenOrErr)).toEqual({
      kind: ResultKind.Ok,
      value: 4,
    });
  });

  it('returns Err when the chained function returns Err', () => {
    expect(chainResult(Ok(3), evenOrErr)).toEqual({
      kind: ResultKind.Err,
      error: 'odd',
    });
  });

  it('leaves a failure unchanged', () => {
    expect(chainResult(Err('odd'), evenOrErr)).toEqual({
      kind: ResultKind.Err,
      error: 'odd',
    });
  });

  it('obeys the left identity law', () => {
    expect(chainResult(Ok(5), asOk)).toEqual(asOk(5));
  });

  it('obeys the right identity law', () => {
    const succeeded = Ok(5);
    const failed = Err<'odd'>('odd');

    expect(chainResult(succeeded, Ok)).toEqual(succeeded);
    expect(chainResult(failed, Ok)).toEqual(failed);
  });

  it('obeys associativity', () => {
    const succeeded = Ok(4);
    const failed = Err<'odd'>('odd');
    const left = (result: Result<number, 'odd'>) =>
      chainResult(chainResult(result, evenOrErr), positiveOrErr);
    const right = (result: Result<number, 'odd'>) =>
      chainResult(result, (value) =>
        chainResult(evenOrErr(value), positiveOrErr),
      );

    expect(left(succeeded)).toEqual(right(succeeded));
    expect(left(failed)).toEqual(right(failed));
    expect(left(Ok(3))).toEqual(right(Ok(3)));
    expect(left(Ok(-2))).toEqual(right(Ok(-2)));
  });
});

describe('matchResult', () => {
  it('runs the ok branch for a success value', () => {
    expect(
      matchResult(Ok('Ada'), {
        ok: (value) => value,
        err: () => 'missing',
      }),
    ).toBe('Ada');
  });

  it('runs the err branch for a failure value', () => {
    expect(
      matchResult(Err('unreadable'), {
        ok: (value) => value,
        err: () => 'missing',
      }),
    ).toBe('missing');
  });
});
