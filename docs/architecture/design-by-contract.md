# Design by Contract

Status: Chosen direction, with open modelling choices

This document records an Atomic Engineering pattern. See `docs/architecture/README.md`.

The contract language is the three clauses. Clause names are nouns. Runtime check functions are verbs that name those clauses. Each check receives the value, a yes-or-no predicate, and a message.

## 1. Purpose

Guard programmer assumptions with contracts. Every contracted function or value states what must be true, who is responsible, and what happens when a programmer breaks that statement.

A contract has three clauses:

| Clause        | Meaning                                   | Responsibility |
| ------------- | ----------------------------------------- | -------------- |
| Precondition  | What must be true on entry                | Caller         |
| Postcondition | What the function guarantees on exit      | Callee         |
| Invariant     | What remains true of a value or aggregate | Type or owner  |

A broken clause is a contract violation. A contract violation is a programmer error.

## 2. Precondition

A precondition is the caller's obligation. The callee may rely on it.

Examples of a precondition:

- A use case received a value a parser already claimed was valid
- A decrypt path was called only from a composition root that is allowed to decrypt
- An identifier already accepted as a branded value still satisfies that type

If a precondition fails, the caller is at fault. The failure is a contract violation: `PreconditionViolationError`.

Untrusted input is outside this clause. See validation below.

The runtime check is `checkPrecondition(value, predicate, message)`. The predicate answers yes or no. The clause name chooses `PreconditionViolationError`.

## 3. Postcondition

A postcondition is the callee's obligation. The caller may rely on it.

Examples of a postcondition:

- A repository returns a record that still has the required field
- A function that accepted an identifier returns a result that keeps that identifier
- A contracted function returns either its success value or a documented expected outcome

If a postcondition fails, the callee is at fault. The failure is a contract violation: `PostconditionViolationError`.

The runtime check is `checkPostcondition(value, predicate, message)`. The predicate answers yes or no. The clause name chooses `PostconditionViolationError`.

## 4. Invariant

An invariant is what remains true of a value or aggregate for as long as that value or aggregate exists.

Examples of an invariant:

- A branded identifier is always a valid identifier
- Non-empty text is never empty
- An aggregate remains consistent after each successful operation

Construction establishes an invariant. Later checks confirm that an already established invariant still holds. See [branded-types.md](branded-types.md).

If an invariant fails, the type or owner is at fault. The failure is a contract violation: `InvariantViolationError`.

The runtime check is `checkInvariant(value, predicate, message)`. The predicate answers yes or no. The clause name chooses `InvariantViolationError`.

## 5. Contract violation, expected outcome, and infrastructure failure

These three results stay distinct.

| Result                 | Meaning                           | Handling                                      |
| ---------------------- | --------------------------------- | --------------------------------------------- |
| Contract violation     | A programmer broke a clause       | Throw the matching clause violation error     |
| Expected outcome       | A known business or operator case | Return a value                                |
| Infrastructure failure | A dependency failed               | Throw, with the original failure as the cause |

A broken clause throws a clause-specific error: `PreconditionViolationError`, `PostconditionViolationError`, or `InvariantViolationError`. Each inherits from `ContractViolationError` and records the clause and the message. The server boundary catches `ContractViolationError`. Contract violations throw, log, and reach that boundary. See [observability.md](observability.md).

Expected outcomes stay as values: invalid form input, unknown visitor, failed incident decrypt because the key is missing or wrong. Those values use `Result<T, E>`. See [result.md](result.md).

Clause checks guard the contract. They do not replace validation.

## 6. Validation and contracts

Validation protects a boundary that receives untrusted input. A guest typing an empty name is an expected outcome. That failure returns as a value.

A contract protects a programmer assumption after a value has already been accepted. A failed clause check after that acceptance is a contract violation.

UI validation and domain contracts both exist. See [anti-corruption.md](anti-corruption.md).

The trust boundary for guest command input is the Zod schema. That schema is not written yet. A guest who has not agreed to the waiver is stopped at that form gate. After the schema accepts a payload, `accepted: false` on the agree-to-waiver command is a contract violation. The domain operation throws `PreconditionViolationError`. The inbound anti-corruption layer translates `accepted` and does not enforce that rule.

A trust boundary parses or validates untrusted input once. Inner functions then rely on the accepted types and check their clauses. They do not repeat the boundary parse.

## 7. Where clauses are checked

- Preconditions are checked on entry.
- Postconditions are checked on exit, before the result is returned.
- Invariants are checked when a value is constructed, and whenever an aggregate must still be consistent.

Domain functions, application use cases, adapters, and mappers may all carry contracts. The clause, the responsible party, and the failure kind stay the same in every layer.

Messages for contract violations must not echo secrets or sensitive personal data.

## 8. Relationship to types, documentation, and tests

Compile-time types carry what the type system can express: branded values, absence as `Maybe<T>`, and expected outcomes as `Result<T, E>`.

Runtime clause checks cover what the type system cannot keep honest on its own: a claimed branded value, a cross-field rule, a returned identity, an aggregate invariant.

Each clause check receives the value, a yes-or-no predicate, and a message. The checker applies the predicate to the value. A named predicate, such as a branded type’s `is...` function, can be passed directly.

Each contracted export records its clauses. Tests treat those clauses as the contract:

- A happy path proves the postcondition
- Each documented expected outcome returns as a value
- Each documented precondition, when broken, throws `PreconditionViolationError`
- Each documented postcondition, when broken, throws `PostconditionViolationError`
- Each documented invariant, when broken, throws `InvariantViolationError`

## 9. Portable package

Design by Contract is an internal package in this repository: `packages/design-by-contract`. See [packages.md](packages.md).

The package owns the generic contract machinery:

- The three clauses and their responsibilities
- `ContractViolationError`
- `PreconditionViolationError`, `PostconditionViolationError`, and `InvariantViolationError`
- `checkPrecondition`, `checkPostcondition`, and `checkInvariant`
- The rule that a contract violation is a programmer error

The package does not own:

- Product outcomes, such as an unknown visitor or an unreadable scan
- Product types and product invariants
- Logging adapters, server-boundary wrappers, or UI mapping
- Validation schemas
- Framework, persistence, or device code

`Maybe` is a separate internal package: `packages/maybe`. `Result` is a separate internal package: `packages/result`. Branded types are a separate internal package: `packages/branded-types`. Whether a later published library includes `Maybe` and branded types is still open.

A product applies this pattern by stating its own clauses and expected outcomes. The package supplies the shared meaning of those clauses and the shared failure type.

This first delivery stays internal to this product. Publication as a library is a later decision.

## 10. Primitives

- `ContractViolationError`
- `PreconditionViolationError`
- `PostconditionViolationError`
- `InvariantViolationError`
- `checkPrecondition(value, predicate, message)`
- `checkPostcondition(value, predicate, message)`
- `checkInvariant(value, predicate, message)`

Branded-type companions live in `packages/branded-types`. `ensures...` returns the branded value and throws `InvariantViolationError` on failure. A public function that receives a branded value re-checks it with `checkPrecondition` and that brand’s `is...` predicate. See [branded-types.md](branded-types.md).

## 11. Open modelling choices

- Whether a later published Design by Contract library also includes `Maybe` and branded types
