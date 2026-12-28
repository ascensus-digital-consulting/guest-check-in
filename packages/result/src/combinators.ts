import { Err, Ok, ResultKind, type Result } from './result';

export function mapResult<T, U, E>(
  result: Result<T, E>,
  map: (value: T) => Exclude<U, null | undefined>,
): Result<Exclude<U, null | undefined>, E> {
  if (result.kind === ResultKind.Err) {
    return result;
  }

  return Ok(map(result.value));
}

export function mapResultError<T, E, F>(
  result: Result<T, E>,
  map: (error: E) => Exclude<F, null | undefined>,
): Result<T, Exclude<F, null | undefined>> {
  if (result.kind === ResultKind.Ok) {
    return result;
  }

  return Err(map(result.error));
}

export function chainResult<T, U, E, F>(
  result: Result<T, E>,
  chain: (value: T) => Result<U, F>,
): Result<U, E | F> {
  if (result.kind === ResultKind.Err) {
    return result;
  }

  return chain(result.value);
}

export function matchResult<T, E, U>(
  result: Result<T, E>,
  cases: {
    readonly ok: (value: T) => U;
    readonly err: (error: E) => U;
  },
): U {
  if (result.kind === ResultKind.Ok) {
    return cases.ok(result.value);
  }

  return cases.err(result.error);
}
