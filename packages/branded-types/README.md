# Branded types

Usage guide for `@internal/branded-types`. The pattern record is `docs/architecture/branded-types.md`.

A branded type carries one invariant in the type system. This package contains `Email`, `Millisecond`, `NonEmptyString`, and `PhoneNumber`.

| Brand            | Invariant                                                                |
| ---------------- | ------------------------------------------------------------------------ |
| `Email`          | Non-empty address containing `@`, trimmed                                |
| `Millisecond`    | Positive integer                                                         |
| `NonEmptyString` | String that still has content after trimming whitespace                  |
| `PhoneNumber`    | 10-digit US number, optionally prefixed with country code 1, formatted   |

## Import

```ts
import {
  ensuresEmail,
  ensuresMillisecond,
  ensuresNonEmptyString,
  ensuresPhoneNumber,
  isEmail,
  isMillisecond,
  isNonEmptyString,
  isPhoneNumber,
  type Email,
  type Millisecond,
  type NonEmptyString,
  type PhoneNumber,
} from '@internal/branded-types';
```

## Module rule

Every branded-type module follows the same rule:

- One module owns the brand, the predicate, and the mint.
- `is...` answers yes or no and does not mint.
- `ensures...` checks the invariant and returns the branded value.
- A public function that receives the brand re-checks it with `checkPrecondition` and `is...`.

`is...` belongs at validation of untrusted input. A false result is an expected outcome. After `is...` returns true, construction still goes through `ensures...`.

`ensures...` belongs at construction and at boundaries, where a raw value becomes a branded value. It accepts `unknown`. A failed mint throws `InvariantViolationError`. A source literal that the programmer already accepts goes straight to `ensures...`.

A branded parameter is a claim until a check establishes it. Call `checkPrecondition` with the brand’s `is...` predicate on entry to every public function that receives that brand, until this repository requires type-aware lint that rejects unsafe casts. Internal helpers may rely on a value that already crossed that public boundary. A failed re-check throws `PreconditionViolationError`.

```ts
import { checkPrecondition } from '@internal/design-by-contract';

function useBrand(value: Brand): void {
  checkPrecondition(value, isBrand, 'value must already be a Brand');
}
```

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

- `email.unit.test.ts`
- `millisecond.unit.test.ts`
- `nonEmptyString.unit.test.ts`
- `phoneNumber.unit.test.ts`
