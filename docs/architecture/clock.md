# Clock

Status: Chosen direction, internal package recorded

This document records an Atomic Engineering pattern. See `docs/architecture/README.md`.

## 1. Purpose

Keep system time behind a driven port. `Date` is an acceptable instant type. `Date` operations that obtain or construct an instant, such as `new Date()` and `Date.now()`, are not. Guest forms and other driving adapters do not supply the agreement instant. Inbound anti-corruption does not stamp time onto domain input.

Reading the clock is I/O. Callers depend on the clock port. A thin adapter performs the read. See [hexagonal.md](hexagonal.md) and [application-pipeline.md](application-pipeline.md).

## 2. Port

The clock port is a driven port. It returns a `Date` instant. The domain uses that same `Date` type.

```ts
export type Clock = {
  now: () => Date;
};
```

`now()` returns the current instant. The port does not format, brand, or store that value. A valid `Date` is a postcondition of `now()`. The clock adapter owns that clause.

Because the port and the domain share the `Date` model, a clock anti-corruption layer would pass the same value through and add no translation. The domain may depend on `Clock` directly. See [anti-corruption.md](anti-corruption.md).

## 3. Adapter

`SystemClockAdapter` implements `Clock` and returns `new Date()`. Tests supply a fake clock that returns a fixed `Date`.

The adapter stays thin. It reads the clock, checks that the instant is a valid `Date`, and stops there. It is the production place that may perform the `Date` operation that obtains the current instant.

## 4. Domain time

Inbound anti-corruption translates the driving payload only. It does not receive `Clock`, and domain input does not include a timestamp.

The agreement instant is domain work. When a domain operation records an agreement, it receives `Clock`, calls `now()`, and stores that `Date` on the agreement. The domain trusts the clock postcondition. It does not re-check the returned `Date`. The domain does not call `new Date()`, `Date.now()`, or any other `Date` operation that obtains or constructs an instant.

The first consumer is the waiver agreement command. See [application-pipeline.md](application-pipeline.md).

## 5. Dependency rule

- The domain may import the clock port.
- The domain does not import the clock adapter.
- Application anti-corruption layers do not import the clock adapter.
- Composition roots construct the clock adapter and bind it to the port.

## 6. Portable package

`Clock` is an internal package in this repository: `packages/clock`. See [packages.md](packages.md).

The package owns the generic clock machinery:

- The `Clock` port
- `SystemClockAdapter`
- The valid-`Date` postcondition on `now()`

The package does not own:

- Waiver agreement rules
- Composition-root binding
- Fake clocks used by product tests
- Structured logger timestamps

The package depends on Design by Contract. It has no dependency on this product. Publication as a library is a later decision.

## 7. Out of scope for this record

- Binding `SystemClockAdapter` at the waiver command composition root
- Structured logger timestamps

## 8. Primitives

- `Clock`, implemented in `packages/clock`
- `SystemClockAdapter`, implemented in `packages/clock`
