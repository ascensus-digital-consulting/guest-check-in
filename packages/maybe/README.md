# Maybe

Usage guide for `@internal/maybe`. The pattern record is `docs/architecture/domain.md`.

`Maybe<T>` represents a value that is either present or absent. It is a plain object, not a class. Domain values use `Maybe<T>` for absence. `null` and `undefined` stay at boundaries.

## Import

```ts
import {
  chainMaybe,
  mapMaybe,
  matchMaybe,
  maybeFromNullish,
  maybeToNull,
  maybeToUndefined,
  MaybeKind,
  None,
  Some,
  type Maybe,
} from '@internal/maybe';
```

## Type

```ts
type Maybe<T> = { kind: 'some'; value: T } | { kind: 'none' };
```

Compare against `MaybeKind.Some` and `MaybeKind.None`. After a `Some` check, TypeScript narrows and `value` is available.

```ts
if (account.kind === MaybeKind.None) {
  return None();
}

const current = account.value;
```

Do not read `.value` without narrowing. Do not use truthiness: `Some(0)` and `Some(false)` are present.

## Constructors

```ts
const present: Maybe<string> = Some('Ada');
const absent: Maybe<string> = None();
```

- `Some` wraps the value as-is. `Some(0)`, `Some(false)`, `Some(Empty)`, and `Some([])` are present.
- `Some` rejects `null` and `undefined`. Absence is `None()`.
- Prefer `None()` at call sites. Use `None<T>()` when inference needs help.

## Map, chain, and match

These are standalone functions. A `Maybe` value stays a serializable object.

```ts
const length = mapMaybe(Some('Ada'), (value) => value.length);

const parsed = chainMaybe(maybeFromNullish(rawId), parseGuid);

const label = matchMaybe(name, {
  some: (value) => value,
  none: () => 'Guest',
});
```

- `mapMaybe` transforms a present value and leaves `None` unchanged.
- `chainMaybe` feeds a present value into a function that itself returns `Maybe`.
- `matchMaybe` handles both branches and returns one result.

Kind checks remain valid for a single branch. Use `chainMaybe` when one present value feeds the next optional step.

## Boundary helpers

Convert at seams. Domain code should receive already-normalized `Maybe<T>`.

| Helper             | Direction                             | Absence encoding                       |
| ------------------ | ------------------------------------- | -------------------------------------- |
| `maybeFromNullish` | `T \| null \| undefined` → `Maybe<T>` | `null` and `undefined` become `None()` |
| `maybeToUndefined` | `Maybe<T>` → `T \| undefined`         | `None()` becomes `undefined`           |
| `maybeToNull`      | `Maybe<T>` → `T \| null`              | `None()` becomes `null`                |

```ts
const status = maybeFromNullish(row.kyc_status);

data: {
  account_subtype_id: maybeToNull(accountSubtypeId),
  account_legal_name: maybeToUndefined(accountLegalName),
}
```

`maybeFromNullish` treats both `null` and `undefined` as absence. It does not trim strings or treat `Empty` as absence. Empty or whitespace-only text is a branded-type concern, not a `Maybe` concern.

`maybeToUndefined` and `maybeToNull` choose the outbound absence value. An adapter may then treat `undefined` as skip and `null` as clear. That policy belongs at the seam.

## Null policy

```
wire/DB:  T | null | undefined
    ↓  maybeFromNullish
domain:   Maybe<T>
    ↓  maybeToUndefined / maybeToNull
wire/DB:  T | null | undefined
```

1. Convert `null` and `undefined` to `Maybe<T>` before domain work.
2. Keep expected absence as `None()` or a named result. Throw only for contract violations.
3. Convert back at persistence or API edges with the helper that matches the boundary encoding.

`Maybe` covers absence of a value. An unknown visitor, expired waiver, or unreadable scan is an expected business outcome and uses `Result`. See `@internal/result`.

## What this package does not do

- Expected outcomes. Use `Result` for that.
- Branded types, including non-empty string helpers
- Persistence-library policy
- View-model rules
- Product outcomes
- Async helpers
- A class API, `fp-ts` `Option`, or a full functional library

## Tests

From the repository root:

```bash
npm test
```

Unit tests sit beside the code:

- `maybe.unit.test.ts`
- `combinators.unit.test.ts`
- `boundary.unit.test.ts`
