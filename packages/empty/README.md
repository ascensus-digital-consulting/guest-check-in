# Empty

Usage guide for `@internal/empty`. The pattern record is `docs/architecture/empty.md`.

`Empty` is the named empty string. Use it wherever the empty string is meant.

## Import

```ts
import { Empty } from '@internal/empty';
```

## Value

```ts
const cleared = Empty;
```

`Empty` is a present string with no characters. It is not absence. Use `None()` from `@internal/maybe` when a value is absent. `Some(Empty)` is present.

`Empty` is not whitespace. A string of spaces is a different value.

## What this package does not do

- Represent absence. Use `Maybe` for that.
- Brand non-empty text. Use `NonEmptyString` for that.
- Trim, validate, or otherwise transform strings.

## Tests

From the repository root:

```bash
npm test
```

Unit tests sit beside the code:

- `empty.unit.test.ts`
