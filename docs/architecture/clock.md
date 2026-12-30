# Clock

Status: Chosen direction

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

`now()` returns the current instant. The port does not format, brand, or store that value.

Because the port and the domain share the `Date` model, a clock anti-corruption layer would pass the same value through and add no translation. The domain may depend on `Clock` directly. See [anti-corruption.md](anti-corruption.md).

## 3. Adapter

`SystemClockAdapter` implements `Clock` and returns `new Date()`. Tests supply a fake clock that returns a fixed `Date`.

The adapter stays thin. It reads the clock and stops there. It is the production place that may perform the `Date` operation that obtains the current instant.

## 4. Domain time

Inbound anti-corruption translates the driving payload only. It does not receive `Clock`, and domain input does not include a timestamp.

The agreement instant is domain work. When a domain operation records an agreement, it receives `Clock`, calls `now()`, and stores that `Date` on the agreement. The domain does not call `new Date()`, `Date.now()`, or any other `Date` operation that obtains or constructs an instant.

The first consumer is the waiver agreement command. The clock port lives with that slice until a second slice needs the same contract. See [application-pipeline.md](application-pipeline.md).

## 5. Dependency rule

- The domain may import the clock port.
- The domain does not import the clock adapter.
- Application anti-corruption layers do not import the clock adapter.
- Composition roots construct the clock adapter and bind it to the port.

## 6. Out of scope for this record

- Binding `SystemClockAdapter` at the waiver command composition root
- Structured logger timestamps
- Extraction of `Clock` into a reusable package

## 7. Primitives

- `Clock`
- `SystemClockAdapter`
