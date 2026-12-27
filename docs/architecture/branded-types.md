# Branded types

Status: Chosen direction

This document records an Atomic Engineering pattern. See `docs/architecture/README.md`.

## 1. Purpose

Use branded types so domain and application values carry their meaning in the type system. A `Guid` is not interchangeable with an arbitrary string. A `NonEmptyString` is not interchangeable with a possibly empty string.

Examples named so far: `Guid`, `NonEmptyString`. Further branded types follow the same shape.

## 2. Companion functions

Each branded type comes with two companions.

| Function     | Role                                                                                                |
| ------------ | --------------------------------------------------------------------------------------------------- |
| `ensures...` | Invariant. Establishes that a value satisfies the type.                                             |
| `asserts...` | Precondition and postcondition. Checks that a value already claimed to satisfy the type still does. |

Examples of the naming pattern:

- `ensuresGuid`, `assertsGuid`
- `ensuresNonEmptyString`, `assertsNonEmptyString`

`ensures...` belongs at construction and at anti-corruption boundaries, where a raw value becomes a branded value.

`asserts...` belongs at preconditions and postconditions, where a contract assumes the branded invariant already holds. A failed assertion is a contract violation.

## 3. Relationship to other patterns

- Design by Contract names the three clauses: precondition, postcondition, and invariant. A branded type carries an invariant. Construction establishes that invariant. A precondition or postcondition may require that the invariant still holds. A broken clause throws `ContractViolationError`. See [design-by-contract.md](design-by-contract.md).
- The domain uses branded types for values that must not be `null` or `undefined`. Absence remains `Maybe<T>`. See [domain.md](domain.md).
- Adapters convert foreign strings and identifiers into branded types at the boundary. See [anti-corruption.md](anti-corruption.md).

Expected validation failures, such as a guest typing an empty name, stay as values. A failed `asserts...` after a value was already accepted is a contract violation.

## 4. Candidate primitives

- Brand helper or brand convention
- `Guid`, `ensuresGuid`, `assertsGuid`
- `NonEmptyString`, `ensuresNonEmptyString`, `assertsNonEmptyString`
- Further branded types as product and domain values appear

## 5. Open modelling choices

- Whether `ensures...` returns the branded value, or only checks and throws
- Whether `asserts...` uses a TypeScript assertion predicate
- Whether a failed `ensures...` always throws `ContractViolationError`, or can return a validation result at the UI boundary
