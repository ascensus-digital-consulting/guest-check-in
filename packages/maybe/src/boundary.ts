import { matchMaybe } from './combinators';
import { None, Some, type Maybe } from './maybe';

export function maybeFromNullish<T>(
  value: T | null | undefined,
): Maybe<Exclude<T, null | undefined>> {
  if (value === null || value === undefined) {
    return None();
  }

  return Some(value as Exclude<T, null | undefined>);
}

export function maybeToUndefined<T>(maybe: Maybe<T>): T | undefined {
  return matchMaybe(maybe, {
    some: (value) => value,
    none: () => undefined,
  });
}

export function maybeToNull<T>(maybe: Maybe<T>): T | null {
  return matchMaybe(maybe, {
    some: (value) => value,
    none: () => null,
  });
}
