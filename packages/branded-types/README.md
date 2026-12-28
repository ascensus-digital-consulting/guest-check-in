# Branded types

Usage guide for `@internal/branded-types`. The pattern record is `docs/architecture/branded-types.md`.

A branded type carries one invariant in the type system. `Millisecond` is a positive integer. A raw `number` is not a `Millisecond`.

This first delivery contains `Millisecond` only.

## Import

```ts
import {
  assertsMillisecond,
  ensuresMillisecond,
  isMillisecond,
  type Millisecond,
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

`assertsMillisecond(value: Millisecond): asserts value is Millisecond` checks a value that already claims to be a `Millisecond`.

```ts
function startTimer(delay: Millisecond): void {
  assertsMillisecond(delay);
  // delay is a positive integer
}
```

Call this on entry to every public function that receives a `Millisecond`, until this repository requires type-aware lint that rejects unsafe casts. Internal helpers may rely on a value that already crossed that public boundary.

A failed re-check throws `PreconditionViolationError`. The caller owed a real `Millisecond`.

`assertsMillisecond` accepts `Millisecond`, not `unknown`. `unknown` is the mint’s input.

## Validation

`isMillisecond(value: unknown): boolean` reports whether a raw value satisfies the predicate. It does not mint the brand.

```ts
if (!isMillisecond(raw)) {
  return;
}

const delay = ensuresMillisecond(raw);
```

Use this for untrusted input. A false result is an expected outcome. After `isMillisecond` returns true, construction still goes through `ensuresMillisecond`.

## What this package does not do

- HID capture, timers, or other product behaviour
- `Guid` or `NonEmptyString`, until those brands are written
- Type-aware lint rules
- Logging, UI mapping, or framework code

## Tests

From the repository root:

```bash
npm test
```

Unit tests sit beside the code:

- `millisecond.unit.test.ts`
