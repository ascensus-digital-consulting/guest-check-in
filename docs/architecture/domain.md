# Domain layer and Maybe

Status: Chosen direction, with open modelling choices

This document records an Atomic Engineering pattern. See `docs/architecture/README.md`.

## 1. Purpose

The domain holds product meaning and rules. Domain values do not use `null` or `undefined`. Absence is converted to a lightweight `Maybe<T>` at the domain boundary. Domain values that have invariants, such as identifiers and non-empty text, use branded types. See [branded-types.md](branded-types.md).

## 2. Maybe

`Maybe<T>` is either present or absent. It is a plain discriminated union, not a class. Boundary adapters convert external absence into `Maybe`:

- Persistence `null` becomes absent
- Optional input becomes `Maybe` after validation
- Domain absence maps back to explicit view-model fields

`Maybe` stays small: enough to map, chain, and match. A full functional library is unnecessary.

The chosen primitive surface is:

- `MaybeKind`, `Maybe<T>`, `Some`, and `None`
- `mapMaybe`, `chainMaybe`, and `matchMaybe`
- `maybeFromNullish`, `maybeToUndefined`, and `maybeToNull`

`Some` wraps a present value, including `0`, `false`, and `Empty`. `Some` rejects `null` and `undefined`. Absence is `None()`. Call sites may branch on `MaybeKind` or use `matchMaybe`. Combinators are standalone functions so a `Maybe` value remains a serializable object. See [empty.md](empty.md).

`Maybe` means absence of a value. It does not represent expected business outcomes such as an unknown visitor, an expired waiver, or an unreadable scan.

## 3. Portable package

`Maybe` is an internal package in this repository: `packages/maybe`. See [packages.md](packages.md).

The package owns the generic absence machinery:

- The `Maybe<T>` type, constructors, and kind constants
- `mapMaybe`, `chainMaybe`, and `matchMaybe`
- Boundary conversion between `Maybe<T>` and `null` or `undefined`

The package does not own:

- Branded types, including non-empty string helpers
- Persistence policy such as skipping a column versus writing `NULL`
- View-model rules
- Product outcomes
- Framework, persistence, or device code

The package has no dependency on Design by Contract, branded types, or this product. Publication as a library is a later decision. Whether a later published Design by Contract library also includes `Maybe` remains open.

## 4. Open modelling choices

- `Maybe` covers absence. Expected business outcomes, such as an expired waiver or an unreadable scan, still need a named result or domain error. That result type is not yet chosen.
- Whether UI view models may keep optional fields, or must also use explicit present/absent values, is still open.

## 5. Primitives

- `Maybe<T>`, implemented in `packages/maybe`
- Branded domain values and their `ensures...` companions. A branded parameter is re-checked with `checkPrecondition` and that brand’s `is...` predicate. Generic brands live in `packages/branded-types`.
- Domain result or error type, once chosen
