# Clock

Status: Chosen direction

This document records an Atomic Engineering pattern. See `docs/architecture/README.md`.

## 1. Purpose

Keep system time behind a driven port. Domain input that needs an authoritative timestamp receives that instant from the application. Guest forms and other driving adapters do not supply it.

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

## 4. Inbound translation

When inbound anti-corruption produces a domain shape that includes a timestamp, it receives `Clock` and calls `now()`. The driving adapter still supplies only the I/O payload, such as form fields.

Composition binds the clock before the command runs. The generic orchestrator still calls inbound anti-corruption with the adapter payload only:

```ts
inboundAcl: (payload) => agreeToWaiverCommandInboundAcl(payload, clock);
```

The first consumer is the waiver agreement command. The clock port lives with that slice until a second slice needs the same contract. See [application-pipeline.md](application-pipeline.md).

## 5. Dependency rule

- Application anti-corruption layers may import the clock port.
- Application anti-corruption layers do not import the clock adapter.
- The domain does not import the clock port or the clock adapter.
- Composition roots construct the clock adapter and bind it to the port.

## 6. Out of scope for this record

- Binding `SystemClockAdapter` at the waiver command composition root
- Structured logger timestamps
- Extraction of `Clock` into a reusable package

## 7. Primitives

- `Clock`
- `SystemClockAdapter`
