# Empty string

Status: Chosen direction, internal package recorded

This document records an Atomic Engineering pattern. See `docs/architecture/README.md`.

## 1. Purpose

Name the empty string so call sites use one shared value. `Empty` is that value. It is the string with no characters.

`Empty` is a present string. It is not absence. `Maybe` still uses `None()` for absence. `Some(Empty)` is present. See [domain.md](domain.md).

`Empty` is not whitespace. A string of spaces is a different value. `NonEmptyString` rejects both `Empty` and whitespace-only text after trim. See [branded-types.md](branded-types.md).

## 2. Rule

Write `Empty` wherever the empty string is meant.

The defining module is the only place that holds the empty-string literal. ESLint rejects `''` and `""` everywhere else.

## 3. Portable package

`Empty` is an internal package in this repository: `packages/empty`. See [packages.md](packages.md).

The package has no dependency on Design by Contract, `Maybe`, branded types, or this product. Every layer may import it, including the design system.

The package stays unpublished until a later extraction decision.

## 4. Primitives

- `Empty`
