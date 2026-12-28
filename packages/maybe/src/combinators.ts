import { MaybeKind, None, Some, type Maybe } from './maybe';

export function mapMaybe<T, U>(
  maybe: Maybe<T>,
  map: (value: T) => Exclude<U, null | undefined>,
): Maybe<Exclude<U, null | undefined>> {
  if (maybe.kind === MaybeKind.None) {
    return None();
  }

  return Some(map(maybe.value));
}

export function chainMaybe<T, U>(
  maybe: Maybe<T>,
  chain: (value: T) => Maybe<U>,
): Maybe<U> {
  if (maybe.kind === MaybeKind.None) {
    return None();
  }

  return chain(maybe.value);
}

export function matchMaybe<T, U>(
  maybe: Maybe<T>,
  cases: {
    readonly some: (value: T) => U;
    readonly none: () => U;
  },
): U {
  if (maybe.kind === MaybeKind.Some) {
    return cases.some(maybe.value);
  }

  return cases.none();
}
