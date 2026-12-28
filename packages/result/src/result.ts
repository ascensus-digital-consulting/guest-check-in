export const ResultKind = {
  Ok: 'ok',
  Err: 'err',
} as const;

export type ResultKind = (typeof ResultKind)[keyof typeof ResultKind];

export type Result<T, E> =
  | { readonly kind: typeof ResultKind.Ok; readonly value: T }
  | { readonly kind: typeof ResultKind.Err; readonly error: E };

export function Ok<T>(
  value: Exclude<T, null | undefined>,
): Result<Exclude<T, null | undefined>, never> {
  if (value === null || value === undefined) {
    throw new TypeError('Ok cannot wrap null or undefined');
  }

  return { kind: ResultKind.Ok, value };
}

export function Err<E>(
  error: Exclude<E, null | undefined>,
): Result<never, Exclude<E, null | undefined>> {
  if (error === null || error === undefined) {
    throw new TypeError('Err cannot wrap null or undefined');
  }

  return { kind: ResultKind.Err, error };
}
