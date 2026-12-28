# Branded types

Usage guide for `@internal/branded-types`. The pattern record is `docs/architecture/branded-types.md`.

A branded type carries one invariant in the type system. `Millisecond` is a positive integer. A raw `number` is not a `Millisecond`. `NonEmptyString` is a string that still has content after trimming whitespace. A raw `string` is not a `NonEmptyString`.

This package contains `Millisecond` and `NonEmptyString`.

## Import

```ts
import {
  assertsNonEmptyString,
  ensuresMillisecond,
  ensuresNonEmptyString,
  isMillisecond,
  isNonEmptyString,
  type Millisecond,
  type NonEmptyString,
} from '@internal/branded-types';
```

## Type

```ts
declare const millisecondBrand: unique symbol;

type Millisecond = number & {
  readonly [millisecondBrand]: true;
};
```

The brand exists for the type checker. At runtime a `Millisecond` is a number. Only `ensuresMillisecond` mints the brand.

## Predicate

A `Millisecond` is a positive integer: `Number.isInteger(value) && value > 0`.

`0`, negative numbers, fractions, `NaN`, `Infinity`, and non-numbers fail the predicate.

## Mint

`ensuresMillisecond(value: unknown): Millisecond` establishes the invariant and returns the branded value.

```ts
const delay = ensuresMillisecond(500);
```

Call this at construction and at boundaries, where a raw value becomes a `Millisecond`. A failed mint throws `InvariantViolationError`.

A source literal such as `500` goes straight to `ensuresMillisecond`.

## Re-check

A public function that receives a `Millisecond` checks its own precondition on entry:

```ts
import { checkPrecondition } from '@internal/design-by-contract';

function startTimer(delay: Millisecond): void {
  checkPrecondition(
    delay,
    isMillisecond,
    'delay must already be a Millisecond',
  );
  // delay is a positive integer
}
```

Call this on entry to every public function that receives a `Millisecond`, until this repository requires type-aware lint that rejects unsafe casts. Internal helpers may rely on a value that already crossed that public boundary.

A failed re-check throws `PreconditionViolationError`. The caller owed a real `Millisecond`.

## Validation

`isMillisecond(value: unknown): boolean` reports whether a raw value satisfies the predicate. It does not mint the brand.

```ts
if (!isMillisecond(raw)) {
  return;
}

const delay = ensuresMillisecond(raw);
```

Use this for untrusted input. A false result is an expected outcome. After `isMillisecond` returns true, construction still goes through `ensuresMillisecond`.

## NonEmptyString

`NonEmptyString` follows the same mint and predicate pattern as `Millisecond`. It still has `assertsNonEmptyString` for the public re-check.

```ts
declare const nonEmptyStringBrand: unique symbol;

type NonEmptyString = string & {
  readonly [nonEmptyStringBrand]: true;
};
```

The brand exists for the type checker. At runtime a `NonEmptyString` is a string. Only `ensuresNonEmptyString` mints the brand.

A `NonEmptyString` is a string that still has content after trimming whitespace: `typeof value === 'string' && value.trim().length > 0`.

`''`, whitespace-only strings, and non-strings fail the predicate. A string such as `' guest '` still has content after trim, so it satisfies this invariant. The minted value keeps the original characters.

`ensuresNonEmptyString(value: unknown): NonEmptyString` establishes the invariant and returns the branded value. A failed mint throws `InvariantViolationError`.

`assertsNonEmptyString(value: NonEmptyString): asserts value is NonEmptyString` checks a value that already claims to be a `NonEmptyString`. A failed re-check throws `PreconditionViolationError`.

`isNonEmptyString(value: unknown): boolean` reports whether a raw value satisfies the predicate. It does not mint the brand. After `isNonEmptyString` returns true, construction still goes through `ensuresNonEmptyString`.

## What this package does not do

- HID capture, timers, or other product behaviour
- `Guid`, until that brand is written
- Type-aware lint rules
- Logging, UI mapping, or framework code

## Tests

From the repository root:

```bash
npm test
```

Unit tests sit beside the code:

- `millisecond.unit.test.ts`
- `nonEmptyString.unit.test.ts`
