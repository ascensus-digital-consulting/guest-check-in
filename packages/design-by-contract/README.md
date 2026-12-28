# Design by Contract

Usage guide for `@internal/design-by-contract`. The pattern record is `docs/architecture/design-by-contract.md`.

This package checks programmer assumptions. A broken clause is a bug. Expected outcomes, such as invalid guest input, stay as return values.

## Import

```ts
import {
  checkInvariant,
  checkPostcondition,
  checkPrecondition,
  ContractViolationError,
  InvariantViolationError,
  PostconditionViolationError,
  PreconditionViolationError,
} from '@internal/design-by-contract';
```

## Clauses

Clause names are nouns. Check functions are verbs.

| Clause        | Check                                           | Thrown error                  | Responsibility |
| ------------- | ----------------------------------------------- | ----------------------------- | -------------- |
| Precondition  | `checkPrecondition(value, predicate, message)`  | `PreconditionViolationError`  | Caller         |
| Postcondition | `checkPostcondition(value, predicate, message)` | `PostconditionViolationError` | Callee         |
| Invariant     | `checkInvariant(value, predicate, message)`     | `InvariantViolationError`     | Type or owner  |

Each check receives the value, a yes-or-no predicate, and a message. The checker applies the predicate to the value. The clause name chooses the error.

A failed check throws immediately. Let that error bubble. Catch `ContractViolationError` at the server boundary. Do not catch a clause error to recover or to turn a bug into a business result.

## Usage

Check a precondition on entry, do the work, then check the postcondition before returning.

```ts
function renameAccount(accountId: string, name: string): string {
  checkPrecondition(
    accountId,
    (value) => value.length > 0,
    'accountId must already be accepted',
  );
  checkPrecondition(
    name,
    (value) => value.length > 0,
    'name must already be accepted',
  );

  const renamed = `${accountId}:${name}`;

  checkPostcondition(
    renamed,
    (value) => value.startsWith(`${accountId}:`),
    'renamed account must keep the accepted identifier',
  );

  return renamed;
}
```

A named predicate can be passed directly:

```ts
function isPositiveInteger(value: number): boolean {
  return Number.isInteger(value) && value > 0;
}

function startTimer(delay: number): void {
  checkPrecondition(
    delay,
    isPositiveInteger,
    'delay must already be a positive integer',
  );
}
```

Check an invariant when a value is constructed, and whenever an aggregate must still be consistent.

```ts
function createNonEmptyText(value: string): string {
  checkInvariant(
    value,
    (text) => text.length > 0,
    'text must remain non-empty',
  );
  return value;
}
```

## Errors

Each clause error inherits from `ContractViolationError` and records:

- `clause`: `'precondition'`, `'postcondition'`, or `'invariant'`
- `message`: the text passed to the check
- `name`: the specific error class name

```ts
import { Empty } from '@internal/empty';

try {
  checkPrecondition(
    Empty,
    (value) => value.length > 0,
    'caller must supply a valid value',
  );
} catch (error) {
  if (error instanceof PreconditionViolationError) {
    // error.clause === 'precondition'
  }

  if (error instanceof ContractViolationError) {
    // any broken clause
  }
}
```

Messages must not echo secrets or sensitive personal data.

## What this package does not do

- Validate untrusted input. That failure is an expected outcome and returns as a value.
- Represent absence. Use `Maybe` for that.
- Log, map UI errors, or talk to devices, frameworks, or persistence.

## Tests

From the repository root:

```bash
npm test
```

Unit tests sit beside the code:

- `clauses.unit.test.ts`
- `contract-violation-errors.unit.test.ts`
