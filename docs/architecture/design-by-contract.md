# Design by Contract

Status: Chosen direction

This document records an Atomic Engineering pattern. See `docs/architecture/README.md`.

## 1. Purpose

Guard programmer assumptions with contracts. Use `ContractViolationError` and assertions for broken preconditions, postconditions, and invariants.

## 2. What throws

A contract violation is a programmer error. Examples: a use case received a value a parser already claimed was valid; a repository returned a record missing a required field; a decrypt path was called from a composition root that must not decrypt.

Contract violations throw, log, and reach the server boundary.

## 3. What returns as a value

Guest-facing and operator-facing expected outcomes stay as values: invalid form input, unknown visitor, failed incident decrypt because the key is missing or wrong.

Assertions guard the contract. They do not replace validation.

## 4. Candidate primitives

- `assert(condition, message)`
- `ContractViolationError`
