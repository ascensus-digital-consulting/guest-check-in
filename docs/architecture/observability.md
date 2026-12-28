# Logging and server boundaries

Status: Chosen direction, logger package recorded

This document records Atomic Engineering patterns. See `docs/architecture/README.md`.

## 1. Structured logging

Use a logger that writes one JSON record per call. The record schema is:

| Field        | Required | Meaning                                                          |
| ------------ | -------- | ---------------------------------------------------------------- |
| `timestamp`  | Yes      | ISO-8601 time, added by the logger                               |
| `level`      | Yes      | `debug`, `info`, `warn`, or `error`                              |
| `event`      | Yes      | Stable name, such as `hid.scan_complete`                         |
| `message`    | Yes      | Short human summary                                              |
| Extra fields | No       | Named `string`, `number`, or `boolean` values from the call site |

Request id, principal, and outcome join this schema when a server request or use case has those values.

Debug logging is on locally (`NODE_ENV=development`) and in Vercel development (`VERCEL_ENV=development`). In all other environments, debug logging is off unless `LOG_DEBUG` is `1` or `true`.

Sensitive values stay out of logs: scan payloads, names, emails, phone numbers, keys, peppers, and decrypted PII. Identifiers may appear only in redacted form. Application code calls the logger. The logger is the only place that writes to the console.

Client-side kiosk logs are a separate channel. The server logger remains the system of record.

## 2. Exceptions at the server boundary

Unexpected exceptions bubble. Catch them once, at the server boundary, log them, and return a safe failure.

`withBoundaryLogging(...)` owns correlation id, timing, error classification, and redaction. Derived wrappers adapt that function to server actions, API routes, page routes, and later entry types.

Expected outcomes still return as values. A missing visitor is a result. A contract violation or unexpected failure is an exception.

## 3. Portable package

The logger is an internal package in this repository: `packages/observability`. See [packages.md](packages.md).

The package owns the record schema, the debug gate, JSON emission, and omission of denied field names. It does not own server-boundary wrappers, request correlation, or a vendor reporter.

## 4. Candidate primitives

- Logger, recorded in `packages/observability`
- `withBoundaryLogging`
- Entry-specific boundary wrappers
