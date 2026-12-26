# Domain layer and Maybe

Status: Chosen direction, with open modelling choices

This document records an Atomic Engineering pattern. See `docs/architecture/README.md`.

## 1. Purpose

The domain holds product meaning and rules. Domain values do not use `null` or `undefined`. Absence is converted to a lightweight `Maybe<T>` at the domain boundary. Domain values that have invariants, such as identifiers and non-empty text, use branded types. See [branded-types.md](branded-types.md).

## 2. Maybe

`Maybe<T>` is either present or absent. Boundary adapters convert external absence into `Maybe`:

- Persistence `null` becomes absent
- Optional input becomes `Maybe` after validation
- Domain absence maps back to explicit view-model fields

`Maybe` stays small: enough to map, chain, and match. A full functional library is unnecessary.

## 3. Open modelling choices

- `Maybe` covers absence. Expected business outcomes, such as an expired waiver or an unreadable scan, still need a named result or domain error. That result type is not yet chosen.
- Whether UI view models may keep optional fields, or must also use explicit present/absent values, is still open.

## 4. Candidate primitives

- `Maybe<T>`
- Branded domain values and their `ensures...` / `asserts...` companions
- Domain result or error type, once chosen
