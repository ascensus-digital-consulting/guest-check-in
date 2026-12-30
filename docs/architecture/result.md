# Result and expected outcomes

Status: Chosen direction, internal package recorded

This document records an Atomic Engineering pattern. See `docs/architecture/README.md`.

## 1. Purpose

Expected business outcomes return as values. `Result<T, E>` is that value. It sits beside `Maybe<T>`. `Maybe` means a value is present or absent. `Result` means an operation succeeded, or it returned a known failure. See [domain.md](domain.md) and [design-by-contract.md](design-by-contract.md).

An unknown visitor, an expired waiver, and an unreadable scan are expected outcomes. Each of those cases returns a `Result`. The product names the error. The generic type carries it.

## 2. Result

`Result<T, E>` is either success or failure. It is a plain discriminated union, not a class.

The chosen primitive surface is:

- `ResultKind`, `Result<T, E>`, `Ok`, and `Err`
- `mapResult`, `mapResultError`, `chainResult`, and `matchResult`

`Ok` wraps a success value, including `0`, `false`, and `Empty`. `Err` wraps an error value. Both constructors reject `null` and `undefined`. Call sites may branch on `ResultKind` or use `matchResult`. Combinators are standalone functions so a `Result` value remains a serializable object. See [empty.md](empty.md).

`mapResult` transforms a success value and leaves a failure unchanged. `mapResultError` transforms an error and leaves a success unchanged. `chainResult` feeds a success value into a function that itself returns `Result`. The first `Err` skips every later step. `matchResult` handles both branches and returns one value.

`Result` stays small: enough to map, chain, and match. A full functional library is unnecessary.

## 3. Relationship to other patterns

- `Maybe<T>` covers absence of a value. A missing optional field is `None()`. A failed operation is `Err`. See [domain.md](domain.md).
- Design by Contract keeps expected outcomes as values. A contract violation or infrastructure failure still throws. See [design-by-contract.md](design-by-contract.md).
- Anti-corruption layers translate foreign input at the boundary and return `Result` when that translation can fail as an expected outcome. See [anti-corruption.md](anti-corruption.md) and [application-pipeline.md](application-pipeline.md).
- A trust boundary parses or validates untrusted input once. Success becomes `Ok` of an accepted value. Failure becomes `Err` of a named outcome.

## 4. Portable package

`Result` is an internal package in this repository: `packages/result`. See [packages.md](packages.md).

The package owns the generic outcome machinery:

- The `Result<T, E>` type, constructors, and kind constants
- `mapResult`, `mapResultError`, `chainResult`, and `matchResult`

The package does not own:

- `Maybe` and absence
- Product outcomes, such as an unknown visitor or an unreadable scan
- Branded types
- View-model rules
- Framework, persistence, or device code

The package has no dependency on Design by Contract, `Maybe`, branded types, or this product. Publication as a library is a later decision.

## 5. Primitives

- `Result<T, E>`, implemented in `packages/result`
- Product outcome types, once each expected outcome is named
