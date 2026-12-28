# Result

Usage guide for `@internal/result`. The pattern record is `docs/architecture/result.md`.

`Result<T, E>` represents an operation that either succeeded or returned an expected failure. It is a plain object, not a class. Expected business outcomes use `Result`. Absence of a value still uses `Maybe`.

## Import

```ts
import {
  chainResult,
  Err,
  mapResult,
  mapResultError,
  matchResult,
  Ok,
  ResultKind,
  type Result,
} from '@internal/result';
```

## Type

```ts
type Result<T, E> = { kind: 'ok'; value: T } | { kind: 'err'; error: E };
```

Compare against `ResultKind.Ok` and `ResultKind.Err`. After an `Ok` check, TypeScript narrows and `value` is available. After an `Err` check, `error` is available.

```ts
if (parsed.kind === ResultKind.Err) {
  return parsed;
}

const licence = parsed.value;
```

Do not read `.value` or `.error` without narrowing. Do not use truthiness: `Ok(0)` and `Ok(false)` are successes.

## Constructors

```ts
const succeeded: Result<string, 'unreadable'> = Ok('Ada');
const failed: Result<string, 'unreadable'> = Err('unreadable');
```

- `Ok` wraps the success value as-is. `Ok(0)`, `Ok(false)`, `Ok(Empty)`, and `Ok([])` are successes.
- `Err` wraps the error value as-is.
- `Ok` and `Err` reject `null` and `undefined`.

## Map, chain, and match

These are standalone functions. A `Result` value stays a serializable object.

```ts
const length = mapResult(Ok('Ada'), (value) => value.length);

const labelled = mapResultError(Err('missing'), (error) => error.toUpperCase());

const parsed = chainResult(readPayload(raw), translateLicence);

const label = matchResult(parsed, {
  ok: (value) => value,
  err: () => 'Guest',
});
```

- `mapResult` transforms a success value and leaves `Err` unchanged.
- `mapResultError` transforms an error and leaves `Ok` unchanged.
- `chainResult` feeds a success value into a function that itself returns `Result`. The first `Err` skips later steps.
- `matchResult` handles both branches and returns one result.

Kind checks remain valid for a single branch. Use `chainResult` when one successful step feeds the next step that can also fail.

## Relationship to Maybe

`Maybe<T>` means a value is present or absent. `Result<T, E>` means an operation succeeded or returned a known failure.

```ts
const middleName: Maybe<string> = None();
const translated: Result<string, 'unreadable'> = Err('unreadable');
```

A missing optional field is `None()`. An unreadable scan, unknown visitor, or expired waiver is `Err` of a named product outcome. See `@internal/maybe`.

## What this package does not do

- Represent absence. Use `Maybe` for that.
- Name product outcomes
- Branded types
- View-model rules
- Async helpers
- A class API, `fp-ts` `Either`, or a full functional library

## Tests

From the repository root:

```bash
npm test
```

Unit tests sit beside the code:

- `result.unit.test.ts`
- `combinators.unit.test.ts`
