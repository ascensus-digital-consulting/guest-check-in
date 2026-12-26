# Logging and server boundaries

Status: Chosen direction

This document records Atomic Engineering patterns. See `docs/architecture/README.md`.

## 1. Structured logging

Use a logger port with a structured adapter. Records include fields such as time, level, request id, use case, principal, and outcome.

Debug logging is on locally and in development. In all other environments, debug logging is off unless an environment variable enables it.

Sensitive values stay out of logs: scan payloads, names, emails, phone numbers, keys, peppers, and decrypted PII. Identifiers may appear only in redacted form.

Client-side kiosk logs are a separate channel. The server logger remains the system of record.

## 2. Exceptions at the server boundary

Unexpected exceptions bubble. Catch them once, at the server boundary, log them, and return a safe failure.

`withBoundaryLogging(...)` owns correlation id, timing, error classification, and redaction. Derived wrappers adapt that function to server actions, API routes, page routes, and later entry types.

Expected outcomes still return as values. A missing visitor is a result. A contract violation or unexpected failure is an exception.

## 3. Candidate primitives

- Logger port and structured adapter
- `withBoundaryLogging`
- Entry-specific boundary wrappers
