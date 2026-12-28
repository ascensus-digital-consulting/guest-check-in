export const MaybeKind = {
  Some: 'some',
  None: 'none',
} as const;

export type MaybeKind = (typeof MaybeKind)[keyof typeof MaybeKind];

export type Maybe<T> =
  | { readonly kind: typeof MaybeKind.Some; readonly value: T }
  | { readonly kind: typeof MaybeKind.None };

const none: Maybe<never> = Object.freeze({ kind: MaybeKind.None });

export function Some<T>(
  value: Exclude<T, null | undefined>,
): Maybe<Exclude<T, null | undefined>> {
  if (value === null || value === undefined) {
    throw new TypeError(
      'Some cannot wrap null or undefined; use None() for absence',
    );
  }

  return { kind: MaybeKind.Some, value };
}

export function None<T = never>(): Maybe<T> {
  return none as Maybe<T>;
}
