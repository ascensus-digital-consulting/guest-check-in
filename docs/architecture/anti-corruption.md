# Anti-corruption layers

Status: Chosen direction

This document records an Atomic Engineering pattern. See `docs/architecture/README.md`.

## 1. Purpose

Keep foreign models out of the domain. Translate at the edges.

## 2. UI boundary

Pages provide view models. Surfaces render those view models. The mapping from domain results to view models is the UI anti-corruption layer.

UI validation, such as form schemas, protects the form. Domain validation protects the record. Both gates exist.

## 3. Persistence and external systems

Database rows, scan payloads, auth-library sessions, and third-party responses stay in adapters. The domain sees its own types, including branded types. Adapters own the translation and call `ensures...` when a raw value becomes a branded value. A translation that can fail as an expected outcome returns `Result<T, E>`. See [branded-types.md](branded-types.md) and [result.md](result.md).

## 4. Candidate primitives

- View-model mapping at composition roots
- Persistence and external-system adapters for each driven port
