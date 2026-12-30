# Application pipeline, slices, and CQRS

Status: Chosen direction

This document records an Atomic Engineering pattern. See `docs/atomic-product-development.md` and `docs/architecture/README.md`.

This record revises the adapter, port, and anti-corruption placement previously described in [hexagonal.md](hexagonal.md) and [anti-corruption.md](anti-corruption.md). Those documents remain the source for dependency direction and for keeping foreign models out of the domain. This document records the agreed pipeline, single responsibilities, project structure, and lightweight CQRS handling of queries and commands.

## 1. Purpose

Keep each software unit to one job, keep foreign shapes out of the domain, and keep logically related files together so a developer can follow one process without reconstructing it from distant layer folders.

A later goal of this work is an opinionated project template, probably an npm package, that sets up a new project and the guardrails needed to follow these principles. That template is a future extraction. This repository first records and proves the pattern.

## 2. Application, domain, and adapters

The application is broader than the domain. The application includes the anti-corruption layers and the domain.

| Unit                           | Single responsibility                                                    |
| ------------------------------ | ------------------------------------------------------------------------ |
| Driving adapter                | Provide concrete input in the shape the I/O mechanism actually delivers. |
| Driving port                   | Abstract that driving I/O so the application depends on a contract.      |
| Command handler                | Bind a command’s collaborators and hand the accepted payload inward.     |
| Orchestrator                   | Sequence inbound ACL, domain, outbound ACL, and the driven write.        |
| Inbound anti-corruption layer  | Translate concrete input into a domain shape.                            |
| Domain                         | Perform domain operations on domain shapes and return domain shapes.     |
| Outbound anti-corruption layer | Translate a domain shape into the shape required by the driven adapter.  |
| Driven port                    | Abstract that driven I/O so the application depends on a contract.       |
| Driven adapter                 | Perform the I/O.                                                         |

An adapter stays as thin as possible. It provides direct access to the I/O mechanism and stops there.

A port sits between an adapter and an anti-corruption layer. The port speaks the adapter’s language: raw input, a store record, or a view model. Domain language begins after inbound translation and ends before outbound translation.

`Clock` is the exception. `now()` returns a `Date`, and the domain uses that same `Date` type. No clock anti-corruption layer is required. A domain operation that needs the current instant may depend on `Clock` and call `now()`. See [clock.md](clock.md).

A view model is the payload of a UI port. The port is the contract. The view model is the shape that crosses that contract toward a surface.

## 3. Pipeline

```
Thin driving adapter
  → driving port
    → command handler
      → orchestrator
        → inbound anti-corruption layer
          → domain
            → outbound anti-corruption layer
              → driven port
                → thin driven adapter
```

Inbound translation may accept a valid domain shape or return a named expected outcome, such as an unreadable scan. That acceptance or rejection is part of producing a domain result. See [result.md](result.md).

The domain returns domain-shaped output. The orchestrator then hands that output to the outbound anti-corruption layer. The domain does not call adapters.

The generic orchestrator is the command sequencer. Its signature is the inner command pipeline:

```
payload
  → inboundAcl
    → domainOperator
      → outboundAcl
        → drivenAdapter
          → status
```

A command handler binds that command’s collaborators, including `Clock` and the driven port, and calls the orchestrator. The driving adapter stays thin: it accepts I/O, then calls the command port.

## 4. UI

UI uses the same pipeline.

A surface is a driven adapter. It renders a view model. Guest actions on that surface are driving input.

Outbound UI anti-corruption maps a domain result to a view model. Inbound UI anti-corruption maps a guest action to domain input.

The view model matches the shape of the UI. The surface binds that view model and renders. Shared visual primitives remain in the design system: foundations, atoms, and molecules. A surface that belongs to one journey step lives with that step. The design system remains governed by `docs/ux/atomic-design-system.md`. Surfaces stay dumb and render from view models.

## 5. CQRS

Application requests use lightweight CQRS semantics.

| Request | Intent                   | Side effects | Result                                         |
| ------- | ------------------------ | ------------ | ---------------------------------------------- |
| Query   | Load a page or surface   | None         | A view model for that surface                  |
| Command | Run a CTA or other write | One or more  | An outcome, such as success or a named failure |

A query and a command reuse the same adapters, ports, anti-corruption layers, and domain. CQRS names the two kinds of application request. It does not replace the pipeline.

### 5.1 Query

A surface query pulls the data required to render. Read adapters return I/O shapes. Inbound anti-corruption turns those shapes into domain or read shapes. Outbound UI anti-corruption turns that result into a view model. The surface binds the view model and renders.

```
Surface load
  → driving adapter
    → query port
      → query handler
        → driven read ports
          → thin read adapters
        → inbound anti-corruption
          → domain or read shapes
        → outbound UI anti-corruption
          → view model
            → driven UI port
              → surface
```

A query may call one or more driven read ports. Each port still sits between its adapter and the anti-corruption layer for that I/O.

### 5.2 Command

A command starts from UI-shaped input, usually a CTA. The Zod schema is the trust boundary for that input. Inbound anti-corruption translates the accepted payload into a domain shape. Domain operations run. When a domain result needs an authoritative timestamp, the domain operation receives `Clock`, calls `now()`, and stores that `Date`. Each outbound anti-corruption layer then translates the domain result into the shape required by its driven adapter. See [clock.md](clock.md), [anti-corruption.md](anti-corruption.md), and [design-by-contract.md](design-by-contract.md).

```
CTA
  → driving adapter
    → command port
      → command handler
        → orchestrator
          → inbound anti-corruption
            → domain shape
              → domain operations
                → outbound anti-corruption, one or more
                  → driven ports
                    → thin driven adapters
```

A command returns an outcome the journey needs in order to decide what happens next: success, or a named expected failure. That outcome is not a view model.

### 5.3 Command, then query

When a command must update the UI, the application runs two steps. The command mutates. A following query reads the state needed to render.

```
CTA
  → command
    → domain operations
      → driven writes
        → command outcome

then

surface query
  → driven reads
    → view model
      → surface
```

From the guest’s point of view this is one action. Inside the application it is a command followed by a query.

Every surface load, including the load after a CTA, uses the same query path. The view model is always produced by outbound UI anti-corruption from current state. A failed command can still be followed by a query that renders the error on the current surface.

## 6. Project structure

Product work is organised as slices. The top of `src` names guest check-in processes. Inside each slice, the same folders appear, named for the same roles.

| Folder     | Role                                                     |
| ---------- | -------------------------------------------------------- |
| `adapter/` | Thin I/O                                                 |
| `port/`    | Abstraction of that I/O                                  |
| `acl/`     | Translation between I/O shape and domain shape           |
| `domain/`  | Domain types and domain operations                       |
| `handler/` | Bind a command’s collaborators and call the orchestrator |

A slice adds files only for the roles it uses. The folder names stay the same. A query use case and a command use case may live in the same slice.

```
src/
  orchestrator/
  <slice>/
    adapter/
    port/
    acl/
    domain/
    handler/
  design-system/
    foundations/
    atoms/
    molecules/
  app/
```

`src/orchestrator/` holds the generic command sequencer. A slice `handler/` binds that slice’s command collaborators and calls the orchestrator.

`app/` is the composition root. It constructs thin adapters, binds them to ports, issues queries and commands, and starts the journey.

`packages/` holds generic primitives used by every slice, such as `Maybe`, `Result`, branded types, and `Clock`. See [packages.md](packages.md).

A domain type or translator moves to a shared place only when a second slice needs the same contract. Generic primitives may move to `packages/` when the contract is generic.

## 7. Future project template

One goal coming out of this project is an opinionated project template, probably an npm package. That template would set up a new project and the guardrails needed to follow these architectural principles: slice structure, thin adapters, ports, anti-corruption layers, domain boundaries, view models, the generic orchestrator, and CQRS query and command handling.

The template is a later extraction. This product first records the pattern and proves it in the kiosk. Publication, package name, and the exact generator surface remain later decisions. See [packages.md](packages.md).

## 8. Relationship to other patterns

- Dependencies still point inward. Domain code does not import adapters, anti-corruption layers, the design system, or entry points. Domain code may import `Clock`. Other ports stay behind anti-corruption layers.
- Foreign models stay out of the domain. Scan payloads, store records, and view models remain outside `domain/`.
- Expected translation failures return `Result<T, E>`. Absence inside a domain shape still uses `Maybe<T>`.
- Pages remain composition roots. They wire slices, issue queries and commands, and provide view models to surfaces. They do not parse device payloads.

## 9. Sources used while choosing this structure

- Alistair Cockburn, [Hexagonal architecture](https://alistair.cockburn.us/hexagonal-architecture/): ports, driving adapters, and driven adapters.
- Eric Evans, Anti-Corruption Layer: translation that protects the domain model.
- Greg Young and later CQRS practice: commands change state; queries read state and do not change it.
- Robert C. Martin, [Screaming Architecture](https://blog.cleancoder.com/uncle-bob/2011/09/30/Screaming-Architecture.html): the tree should name the product’s use cases.
- Simon Brown, [Modular monoliths](https://simonbrown.je/modular-monolith/): package by component at the top, layers inside the component.
- Jimmy Bogard, [Vertical Slice Architecture](https://www.jimmybogard.com/vertical-slice-architecture/): keep together the files that change together.

## 10. Out of scope for this record

- Adapter implementations
- Use-case implementations
- Surface routing implementation
- Moving the current codebase onto this structure
- Building or publishing the project template
