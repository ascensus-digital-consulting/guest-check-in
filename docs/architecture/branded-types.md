# Branded types

Status: Chosen direction, internal package recorded

This document records an Atomic Engineering pattern. See `docs/architecture/README.md`.

## 1. Purpose

Use branded types so domain and application values carry their meaning in the type system. A `Guid` is not interchangeable with an arbitrary string. An `Email` is not interchangeable with an arbitrary string. A `NonEmptyString` is not interchangeable with a possibly empty string. A `Millisecond` is not interchangeable with an arbitrary number. A `PhoneNumber` is not interchangeable with an arbitrary string.

Examples named so far: `Guid`, `Email`, `NonEmptyString`, `Millisecond`, `PhoneNumber`. Further branded types follow the mint and predicate shape.

## 2. Companion functions

Each branded type comes with a mint and a non-throwing predicate for untrusted input. A public function that receives a branded value checks its own precondition with `checkPrecondition`, the brand’s `is...` predicate, and a message.

| Function     | Role                                                                                      |
| ------------ | ----------------------------------------------------------------------------------------- |
| `ensures...` | Invariant. Establishes that a value satisfies the type, and returns the branded value.    |
| `is...`      | Validation. Reports whether a raw value satisfies the predicate. Does not mint the brand. |

Examples of the naming pattern:

- `ensuresGuid`, `isGuid`
- `ensuresEmail`, `isEmail`
- `ensuresNonEmptyString`, `isNonEmptyString`
- `ensuresMillisecond`, `isMillisecond`
- `ensuresPhoneNumber`, `isPhoneNumber`

`ensures...` belongs at construction and at anti-corruption boundaries, where a raw value becomes a branded value. It accepts `unknown`, checks the invariant, and returns the branded value. A failed `ensures...` throws `InvariantViolationError`.

A public function that receives a branded value re-checks that claim on entry:

```ts
checkPrecondition(delay, isMillisecond, 'delay must already be a Millisecond');
checkPrecondition(
  name,
  isNonEmptyString,
  'name must already be a NonEmptyString',
);
```

A failed check throws `PreconditionViolationError`. The caller owed a real branded value.

`is...` belongs at validation of untrusted input. A false result is an expected outcome. After `is...` returns true, construction still goes through `ensures...`.

A source literal that the programmer already accepts, such as `500`, goes straight to `ensures...`.

## 3. Guarantee

A branded parameter is a claim until a check establishes it.

Until this repository requires type-aware lint that rejects unsafe casts, unsafe `any`, and `@ts-ignore`, every public function that receives a branded parameter calls `checkPrecondition` with that brand’s `is...` predicate on entry. Internal helpers may rely on a value that already crossed that public boundary.

One module owns each brand’s predicate, mint, and type predicates. The public re-check belongs to the clause check.

## 4. Relationship to other patterns

- Design by Contract names the three clauses: precondition, postcondition, and invariant. A branded type carries an invariant. Construction establishes that invariant. A public precondition may require that the invariant still holds. A broken clause throws the matching clause violation error. See [design-by-contract.md](design-by-contract.md).
- The domain uses branded types for values that must not be `null` or `undefined`. Absence remains `Maybe<T>`. See [domain.md](domain.md).
- Anti-corruption layers convert foreign strings and identifiers into branded types at the boundary. See [anti-corruption.md](anti-corruption.md) and [application-pipeline.md](application-pipeline.md).

Expected validation failures, such as a guest typing an empty name, stay as values. A failed branded precondition after a value was already accepted is a contract violation.

## 5. Portable package

Branded types are an internal package in this repository: `packages/branded-types`. See [packages.md](packages.md).

The package contains `Email`, `Millisecond`, `NonEmptyString`, and `PhoneNumber`. Further generic brands follow the mint and predicate shape. Product-specific brands stay in the product. The MVP waiver agreement does not use `Email` or `PhoneNumber`. Those brands stay in the package for later work. See [docs/mvp.md](../mvp.md).

The package depends on Design by Contract and Empty. It stays unpublished until a later extraction decision.

## 6. Primitives

- Brand convention: a unique-symbol intersection with the underlying primitive
- `Email`, `ensuresEmail`, `isEmail`
- `Millisecond`, `ensuresMillisecond`, `isMillisecond`
- `NonEmptyString`, `ensuresNonEmptyString`, `isNonEmptyString`
- `PhoneNumber`, `ensuresPhoneNumber`, `isPhoneNumber`
- `Guid`, `ensuresGuid`, once written

## 7. Open modelling choices

- Whether a later published Design by Contract library also includes `Maybe` and branded types
