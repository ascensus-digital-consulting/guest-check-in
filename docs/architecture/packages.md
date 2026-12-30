# Reusable packages

Status: Chosen direction

This document records an Atomic Engineering pattern. See `docs/atomic-product-development.md` and `docs/architecture/README.md`.

## 1. Purpose

Wherever possible, extract functionality into reusable packages for use across projects. In Atomic Engineering, a package is a composition of primitives that delivers a capability. A feature is a package.

A package may later also be a published library. Features are packages inside the product even before extraction.

## 2. Extraction rule

Extract a primitive or package when the contract is generic, or when a second project needs the same contract. Keep product-specific rules in the product or in the feature package.

Candidate cross-project packages, once their patterns are chosen:

- Design by Contract
- `Maybe`
- `Result`
- Branded types
- `Empty`
- Clock
- Structured logging and boundary wrappers
- Identity token and pepper rotation
- PII sealing and opening
- Authentication pipeline and permission policy
- Opinionated project template and architectural guardrails

Guest check-in, waiver rules, and RRGC surfaces stay in this product.

Design by Contract is an internal package in this repository: `packages/design-by-contract`. It stays unpublished until a later extraction decision.

`Maybe` is an internal package in this repository: `packages/maybe`. It stays unpublished until a later extraction decision.

`Result` is an internal package in this repository: `packages/result`. It stays unpublished until a later extraction decision.

Branded types are an internal package in this repository: `packages/branded-types`. The package contains `Email`, `Millisecond`, `NonEmptyString`, and `PhoneNumber`. It stays unpublished until a later extraction decision.

`Empty` is an internal package in this repository: `packages/empty`. It stays unpublished until a later extraction decision.

`Clock` is an internal package in this repository: `packages/clock`. It contains the `Clock` port and `SystemClockAdapter`. It stays unpublished until a later extraction decision.

The structured logger is an internal package in this repository: `packages/observability`. It stays unpublished until a later extraction decision. Boundary wrappers stay out of this package until those entries exist.

A later goal is an opinionated project template, probably an npm package, that sets up a new project and the guardrails for the application pipeline, slices, and CQRS handling recorded in [application-pipeline.md](application-pipeline.md). That template stays unpublished until this product has proved the pattern.

## 3. Open questions

- Which packages are published libraries on first extraction, and which remain internal packages
- When the first published extraction happens relative to the first check-in feature
- Whether a later published Design by Contract library also includes `Maybe` and branded types
- When the project template is extracted, and what generator surface it publishes
