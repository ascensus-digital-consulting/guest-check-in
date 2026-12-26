# Hexagonal architecture

Status: Chosen direction

This document records an Atomic Engineering pattern. See `docs/atomic-product-development.md` and `docs/architecture/README.md`.

## 1. Purpose

Keep product behaviour independent of devices, frameworks, persistence, and external systems. The application core defines ports. Adapters translate the outside world to those ports. Composition roots construct adapters and pass ports inward.

## 2. Intended layers

These layers are the target structure. They are not yet implemented.

| Layer                 | Responsibility                                                                                            |
| --------------------- | --------------------------------------------------------------------------------------------------------- |
| Domain                | Meaning, invariants, and domain types. No application orchestration, React, Next.js, DOM, or device code. |
| Application           | Ports and use cases. Depends inward on the domain.                                                        |
| Adapters              | Translate a concrete technology to a port.                                                                |
| Design system         | Visual catalogue. Dumb components and surfaces.                                                           |
| Page and server entry | Composition roots and view-model providers.                                                               |
| Lib                   | Shared utilities with no layer knowledge.                                                                 |

The design system remains governed by `docs/ux/atomic-design-system.md`. Device I/O belongs in adapters.

## 3. Dependency rule

Dependencies point inward.

- Domain imports nothing from application, adapters, the design system, or entry points.
- Application imports the domain and its own ports. It does not import adapters, the design system, or entry points.
- Adapters implement application ports. They do not import entry points or design-system organisms.
- The design system does not import application ports, domain types, or adapters.
- Composition roots may construct adapters and depend on ports.

## 4. Ports and adapters

A port is an application-facing contract. A driven adapter implements a port. A driving adapter, such as a page, server action, or route handler, calls application code and supplies port implementations.

Later slices will add ports for concerns such as scanning, guest lookup, waiver storage, sealing, logging, and identity. Each new port follows this boundary.

## 5. Out of scope for this record

- Adapter implementations
- Use-case implementations
- Surface routing implementation
