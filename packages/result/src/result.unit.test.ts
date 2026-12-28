import { Empty } from '@internal/empty';
import { describe, expect, it } from 'vitest';
import { Err, Ok, ResultKind, type Result } from './index';

describe('Ok', () => {
  it('preserves a success string', () => {
    expect(Ok('Ada')).toEqual({ kind: ResultKind.Ok, value: 'Ada' });
  });

  it('preserves falsy success values', () => {
    expect(Ok(0)).toEqual({ kind: ResultKind.Ok, value: 0 });
    expect(Ok(false)).toEqual({ kind: ResultKind.Ok, value: false });
    expect(Ok(Empty)).toEqual({ kind: ResultKind.Ok, value: Empty });
  });

  it('preserves objects and arrays', () => {
    const objectValue = { name: 'Ada' };
    const arrayValue = [1, 2];

    expect(Ok(objectValue)).toEqual({
      kind: ResultKind.Ok,
      value: objectValue,
    });
    expect(Ok(arrayValue)).toEqual({
      kind: ResultKind.Ok,
      value: arrayValue,
    });
  });

  it('rejects null and undefined', () => {
    expect(() => Ok(null as never)).toThrow(TypeError);
    expect(() => Ok(undefined as never)).toThrow(TypeError);
  });
});

describe('Err', () => {
  it('preserves an error value', () => {
    expect(Err('unreadable')).toEqual({
      kind: ResultKind.Err,
      error: 'unreadable',
    });
  });

  it('preserves falsy error values', () => {
    expect(Err(0)).toEqual({ kind: ResultKind.Err, error: 0 });
    expect(Err(false)).toEqual({ kind: ResultKind.Err, error: false });
    expect(Err(Empty)).toEqual({ kind: ResultKind.Err, error: Empty });
  });

  it('rejects null and undefined', () => {
    expect(() => Err(null as never)).toThrow(TypeError);
    expect(() => Err(undefined as never)).toThrow(TypeError);
  });
});

describe('Result discrimination', () => {
  it('narrows value after an Ok check', () => {
    const result: Result<string, 'unreadable'> = Ok('Ada');

    if (result.kind === ResultKind.Ok) {
      const value: string = result.value;
      expect(value).toBe('Ada');
      return;
    }

    throw new Error('expected Ok');
  });

  it('narrows error after an Err check', () => {
    const result: Result<string, 'unreadable'> = Err('unreadable');

    if (result.kind === ResultKind.Err) {
      const error: 'unreadable' = result.error;
      expect(error).toBe('unreadable');
      return;
    }

    throw new Error('expected Err');
  });
});
