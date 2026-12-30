# Clock

Status: Chosen direction

This document records an Atomic Engineering pattern. See `docs/architecture/README.md`.

## 1. Purpose

Keep system time behind a driven port. A domain agreement that needs an authoritative timestamp receives that instant from the application. Guest forms and other driving adapters do not supply it. Inbound anti-corruption does not stamp time onto domain input.

Reading the clock is I/O. The application depends on the clock port. A thin adapter performs the read. See [hexagonal.md](hexagonal.md) and [application-pipeline.md](application-pipeline.md).

## 2. Port

The clock port is a driven port. It speaks the adapter’s language: a `Date` instant.

```ts
export type Clock = {
  now: () => Date;
};
```

`now()` returns the current instant. The port does not format, brand, or store that value.

## 3. Adapter

`SystemClockAdapter` implements `Clock` and returns `new Date()`. Tests supply a fake clock that returns a fixed `Date`.

The adapter stays thin. It reads the clock and stops there.

## 4. Domain time

Inbound anti-corruption translates the driving payload only. It does not receive `Clock`, and domain input does not include a timestamp.

The agreement instant is domain work. The domain may use that instant. The domain does not perform clock I/O. Application orchestration reads `Clock` and supplies the instant when the domain records the agreement.

The first consumer is the waiver agreement command. The clock port lives with that slice until a second slice needs the same contract. See [application-pipeline.md](application-pipeline.md).

## 5. Dependency rule

- Application anti-corruption layers may import the clock port.
- Application anti-corruption layers do not import the clock adapter.
- The domain does not import the clock port or the clock adapter.
- Composition roots construct the clock adapter and bind it to the port.

## 6. Out of scope for this record

- Supplying the agreement instant to the waiver domain operation
- Binding `SystemClockAdapter` at the waiver command composition root
- Structured logger timestamps
- Extraction of `Clock` into a reusable package

## 7. Primitives

- `Clock`
- `SystemClockAdapter`
