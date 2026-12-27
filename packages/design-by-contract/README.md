# Design by Contract

Internal package for the Design by Contract pattern. See `docs/architecture/design-by-contract.md`.

Clause names are nouns. Check functions are verbs:

- `checkPrecondition(condition, message)`
- `checkPostcondition(condition, message)`
- `checkInvariant(condition, message)`

A broken clause throws a matching violation error:

- `PreconditionViolationError`
- `PostconditionViolationError`
- `InvariantViolationError`

Each of those inherits from `ContractViolationError`.
