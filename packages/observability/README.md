# Observability

Usage guide for `@internal/observability`. The pattern record is `docs/architecture/observability.md`.

This package writes structured JSON logs.

## Import

```ts
import { logger } from '@internal/observability';
```

## Record schema

Every record has `timestamp`, `level`, `event`, and `message`. Extra fields are optional named values.

```ts
logger.info({
  event: 'hid.scan_complete',
  message: 'Scan completed',
});
```

`debug` writes only when debug logging is on: locally, in Vercel development, or when `LOG_DEBUG` is `1` or `true`.

Denied field names such as `payload` and `email` are omitted from the record.

## What this package does not do

- Wrap server boundaries
- Correlate requests
- Send logs to a vendor

## Tests

From the repository root:

```bash
npm test
```

Unit tests sit beside the code:

- `debug.unit.test.ts`
- `logger.unit.test.ts`
