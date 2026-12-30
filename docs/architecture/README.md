# Architecture

Status: Initial specification

This catalogue records the Atomic Engineering discussion for guest check-in. Patterns come first. Primitives, packages, and product composition follow after the relevant patterns are chosen.

See `docs/atomic-product-development.md` for the parent frame.

## Pattern catalogue

| Pattern                                | Document                                           | Status                                        |
| -------------------------------------- | -------------------------------------------------- | --------------------------------------------- |
| Hexagonal architecture                 | [hexagonal.md](hexagonal.md)                       | Chosen direction                              |
| Application pipeline, slices, and CQRS | [application-pipeline.md](application-pipeline.md) | Chosen direction                              |
| Domain layer and `Maybe<T>`            | [domain.md](domain.md)                             | Chosen direction, internal package recorded   |
| `Result<T, E>`                         | [result.md](result.md)                             | Chosen direction, internal package recorded   |
| Empty string                           | [empty.md](empty.md)                               | Chosen direction, internal package recorded   |
| Anti-corruption layers                 | [anti-corruption.md](anti-corruption.md)           | Chosen direction                              |
| Clock                                  | [clock.md](clock.md)                               | Chosen direction, internal package recorded   |
| Design by Contract                     | [design-by-contract.md](design-by-contract.md)     | Chosen direction, with open modelling choices |
| Branded types                          | [branded-types.md](branded-types.md)               | Chosen direction, internal package recorded   |
| Structured logging                     | [observability.md](observability.md)               | Chosen direction, logger package recorded     |
| Server boundary exceptions             | [observability.md](observability.md)               | Chosen direction                              |
| Authentication library                 | [identity-and-access.md](identity-and-access.md)   | Open                                          |
| Authentication pipeline                | [identity-and-access.md](identity-and-access.md)   | Chosen direction                              |
| RBAC as permission policy              | [identity-and-access.md](identity-and-access.md)   | Chosen direction                              |
| TOTP MFA                               | [identity-and-access.md](identity-and-access.md)   | Chosen direction, surfaces still open         |
| reCAPTCHA                              | [identity-and-access.md](identity-and-access.md)   | Chosen as a capability, placement still open  |
| Reusable packages                      | [packages.md](packages.md)                         | Chosen direction                              |
| PII sealing and offline decrypt        | [pii-and-identity.md](pii-and-identity.md)         | Deferred past the MVP                         |
| Return-visitor token                   | [pii-and-identity.md](pii-and-identity.md)         | Deferred past the MVP                         |
| Key and pepper rotation                | [pii-and-identity.md](pii-and-identity.md)         | Required if sealing and tokens are adopted    |

## MVP

The first delivery scope is in [docs/mvp.md](../mvp.md).

## Open questions

Design and research questions that engineering is waiting on are in [open-questions.md](open-questions.md).

## Implementation rule

Do not implement a primitive for a pattern that is still open. Do not mix a later adapter slice, such as scanner capture, into these pattern records.
