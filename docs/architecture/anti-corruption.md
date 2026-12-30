# Anti-corruption layers

Status: Chosen direction, pipeline placement revised

This document records an Atomic Engineering pattern. See `docs/architecture/README.md`.

The anti-corruption layer now sits between a port and the domain, as recorded in [application-pipeline.md](application-pipeline.md). This document remains the record for keeping foreign models out of the domain.

## 1. Purpose

Keep foreign models out of the domain. Translate at the edges. When a port already returns the domain model, no anti-corruption layer is required. `Clock` is that case: `now()` returns the `Date` the domain stores. See [clock.md](clock.md).

## 2. UI boundary

A surface query produces a view model. Surfaces render that view model. The mapping from domain results to view models is the UI anti-corruption layer. A view model is the payload of the UI port. See [application-pipeline.md](application-pipeline.md).

UI validation, such as form schemas, protects the form. Domain validation protects the record. Both gates exist.

The trust boundary for guest command input is the Zod schema. That schema is not written yet. After the schema accepts a payload, later layers treat those claims as programmer assumptions. The inbound anti-corruption layer translates the accepted payload into a domain shape. It does not enforce domain rules such as waiver acceptance.

## 3. Persistence and external systems

Database rows, scan payloads, auth-library sessions, and third-party responses stay on the adapter side of the port. The anti-corruption layer translates those foreign shapes into domain types, including branded types, and calls `ensures...` when a raw value becomes a branded value. A translation that can fail as an expected outcome returns `Result<T, E>`. The domain sees its own types. See [branded-types.md](branded-types.md), [result.md](result.md), and [application-pipeline.md](application-pipeline.md).

## 4. Candidate primitives

- View-model mapping in the outbound UI anti-corruption layer
- Persistence and external-system anti-corruption layers for each driven port
