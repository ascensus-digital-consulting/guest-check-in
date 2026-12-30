# Atomic Product Development

Status: Initial specification

## 1. Purpose

Keep product work honest to three disciplines, each with its own source and its own atoms.

This project uses the owner's **Atomic Product Development** frame:

| Discipline         | Owner's question                  | Source of the method               |
| ------------------ | --------------------------------- | ---------------------------------- |
| Atomic Research    | Why are we creating this product? | Daniel Pidcock, Atomic UX Research |
| Atomic Design      | What product are we creating?     | Brad Frost, Atomic Design          |
| Atomic Engineering | How do we create this product?    | This project's owner               |

The why / what / how split is the owner's frame. It is not a claim that Pidcock published "why" or that Frost published "what product to create."

When a statement comes from the owner's frame, say so. When a statement comes from Pidcock or Frost, ground it in their published work.

## 2. Atomic Research

Source: Daniel Pidcock, [What is Atomic UX Research?](https://marvelapp.com/blog/atomic-ux-research/)

Pidcock's method breaks UX knowledge into four connectable parts:

| Atom       | Meaning                                                                            |
| ---------- | ---------------------------------------------------------------------------------- |
| Experiment | "We did this…" The source of the learning.                                         |
| Fact       | "…and we found out this…" Observation only. No opinion.                            |
| Insight    | "…which makes us think this…" Interpretation of one or more facts.                 |
| Conclusion | "…so we'll do that." A recommendation. Testable, so it can start a new experiment. |

Facts, insights, and conclusions connect many-to-many, including across experiments. A conclusion needs supporting insights. An insight needs supporting facts. Research stays evidence-based because those links are visible.

Use this vocabulary when recording or discussing research. Do not invent facts. Do not treat an insight as a fact. Do not treat a conversation guess as a conclusion.

No product research record has been written yet.

## 3. Atomic Design

Source: Brad Frost, [Atomic Design, Chapter 2](https://atomicdesign.bradfrost.com/chapter-2/)

Frost's method is for interface design systems. The five stages work concurrently as a mental model of the UI as both a whole and a collection of parts:

| Stage     | Meaning                                                      |
| --------- | ------------------------------------------------------------ |
| Atoms     | Basic UI building blocks                                     |
| Molecules | Relatively simple groups of UI elements functioning together |
| Organisms | Distinct sections of an interface                            |
| Templates | Page-level layout and content structure                      |
| Pages     | Templates filled with real representative content            |

The kiosk design system applies Frost's method, with local vocabulary in `docs/ux/atomic-design-system.md`. Canvas, Surface, and Panel belong to that design system. They are not engineering primitives.

Frost's published scope is the interface system. Product rules belong to the owner's "what" question, and they still need research evidence and a design decision before engineering begins.

## 4. Atomic Engineering

Source: this project's owner.

After product requirements are in place, technical design proceeds in this order:

**Patterns → Primitives → Packages → Products**

| Level     | Meaning                                                                         |
| --------- | ------------------------------------------------------------------------------- |
| Pattern   | A named solution rule for a technical problem                                   |
| Primitive | A reusable unit of code that implements one or more patterns                    |
| Package   | A composition of primitives that delivers a capability. A feature is a package. |
| Product   | Packages composed into the application                                          |

Choose and record patterns before writing the primitives that implement them. Compose packages from primitives. Compose the product from packages.

Engineering primitives are not design-system atoms. `Maybe<T>` and `Guid` are engineering primitives. `Button` is a design-system atom.

The current pattern catalogue is `docs/architecture/README.md`. MVP scope is `docs/mvp.md`.

## 5. Working order

1. Research records experiments, facts, insights, and conclusions.
2. Design decides what to create, including the interface system.
3. Engineering chooses patterns, then primitives, packages, and product composition.

A later finding can send work back to an earlier discipline. Engineering does not silently change the product. Design does not skip missing evidence by treating an opinion as a fact.

## 6. Vocabulary

Keep these meanings separate:

- Pidcock: experiment, fact, insight, conclusion
- Frost: atom, molecule, organism, template, page
- This design system: canvas, surface, panel, and the Frost stages as applied here
- Owner's engineering method: pattern, primitive, package, product

Do not reuse one discipline's atoms as another discipline's atoms.
