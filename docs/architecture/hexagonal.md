# Hexagonal architecture

Status: Chosen direction, pipeline placement revised

This document records an Atomic Engineering pattern. See `docs/atomic-product-development.md` and `docs/architecture/README.md`.

Adapter, port, and anti-corruption placement now follows [application-pipeline.md](application-pipeline.md). This document remains the record for inside-outside dependency direction.

## 1. Purpose

Keep product behaviour independent of devices, frameworks, persistence, and external systems. The application defines ports. Adapters provide thin access to I/O. Anti-corruption layers translate between the adapter’s shape and the domain shape. Composition roots construct adapters and bind them to ports. See [application-pipeline.md](application-pipeline.md).

## 2. Intended layers

These layers are the target structure. They are not yet implemented.

| Layer                 | Responsibility                                                                                            |
| --------------------- | --------------------------------------------------------------------------------------------------------- |
| Domain                | Meaning, invariants, and domain types. No application orchestration, React, Next.js, DOM, or device code. |
| Application           | Ports, anti-corruption layers, use cases, and queries or commands. Includes the domain.                   |
| Adapters              | Thin I/O. Provide direct access to a device, store, or surface.                                           |
| Design system         | Visual catalogue. Dumb components.                                                                        |
| Page and server entry | Composition roots. Issue queries and commands, and provide view models.                                   |
| Lib                   | Shared utilities with no layer knowledge.                                                                 |

The design system remains governed by `docs/ux/atomic-design-system.md`. Device I/O belongs in adapters.

## 3. Dependency rule

Dependencies point inward.

- Domain imports nothing from application orchestration, adapters, the design system, or entry points. Domain may import `Clock`. Other ports stay behind anti-corruption layers.
- Application anti-corruption layers and use cases import the domain and the ports. They do not import adapters, the design system, or entry points.
- Adapters implement or call ports. They do not import the domain, entry points, or design-system surfaces that belong to a slice.
- The design system does not import application ports, domain types, or adapters.
- Composition roots may construct adapters and depend on ports.

## 4. Ports and adapters

A port sits between an adapter and an anti-corruption layer. It speaks the adapter’s language. A driven adapter implements a port. A driving adapter supplies concrete input through a port. Translation lives in the anti-corruption layer.

`Clock` is the exception recorded in [clock.md](clock.md). The port and the domain share the `Date` instant type, so the domain may call `Clock` directly.

Later slices will add ports for concerns such as scanning, guest lookup, waiver storage, sealing, logging, and identity. Each new port follows this boundary unless a later record names another exception.

## 5. Out of scope for this record

- Adapter implementations
- Use-case implementations
- Surface routing implementation
