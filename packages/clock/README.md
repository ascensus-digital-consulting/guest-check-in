# Clock

Usage guide for `@internal/clock`. The pattern record is `docs/architecture/clock.md`.

`Clock` is the driven port for the current instant. `SystemClockAdapter` reads the system clock. `Date` is the instant type. Callers do not use `new Date()` or `Date.now()` to obtain the current instant.

## Import

```ts
import { SystemClockAdapter, type Clock } from '@internal/clock';
```

## Port

```ts
type Clock = {
  now: () => Date;
};
```

`now()` returns the current instant. A valid `Date` is a postcondition of `now()`. The clock adapter owns that clause.

## Adapter

`SystemClockAdapter` implements `Clock`. It reads the system clock, checks that the instant is a valid `Date`, and returns it.

```ts
const clock: Clock = SystemClockAdapter;
const instant = clock.now();
```

Tests supply a fake clock that returns a fixed `Date`.

## What this package does not do

- Record waiver agreements or other product rules.
- Bind the adapter at a composition root.
- Format, brand, or store the instant.
- Provide a fake clock.

## Tests

From the repository root:

```bash
npm test
```

Unit tests sit beside the code:

- `systemClockAdapter.unit.test.ts`
