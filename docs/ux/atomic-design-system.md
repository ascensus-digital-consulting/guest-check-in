# Atomic Design System — Architecture and Kickoff

Status: Initial specification  
Approach: Developer-first, code-native, agent-assisted

## 1. Purpose

Establish a maintainable design system and a repeatable UX and visual design process that can be operated by engineers and AI agents without a separate design application or dedicated visual designer.

The system must support visual exploration, rapid prototyping, consistent implementation, accessibility, reuse, and independent design validation.

Atomic Design is a shared language for semantic responsibility and abstraction boundaries, not a taxonomy based on implementation complexity.

## 2. Core decisions

- Code is the authoritative source of implemented design tokens, components and behaviour.
- Storybook is the living design system, component catalogue, interactive prototyping environment and design review surface.
- Git versions the system and its associated specifications and design decisions.
- Figma and design-to-code translation are outside the workflow.
- UX requirements, art direction and design decisions are recorded separately from implementation.
- Approved design decisions constrain production work; experimental designs may deliberately diverge from them.
- The system is developed incrementally against representative application screens, not a speculative catalogue of every possible component.
- Human approval is required for initial UX direction, visual identity and material changes to approved design conventions.

### Technology baseline

Use React, TypeScript, Next.js, Tailwind CSS, shadcn/ui and Storybook where consistent with the existing project's architecture. Use Playwright for rendered browser inspection and interaction testing; use automated accessibility and visual regression testing where practical.

Treat shadcn/ui as a starting point for accessible implementation, not as an imposed visual identity or exhaustive component inventory. Verify the repository's existing dependencies and conventions before introducing or changing tooling.

## 3. Atomic classification

Classify a component according to its externally observable semantic responsibility and public contract within this system.

The number of children, composition depth, complexity, reuse frequency, domain coupling and internal layout do not independently determine classification.

| Level | Defining responsibility | Examples |
| --- | --- | --- |
| Foundations | Define design primitives and conventions; not UI components | Colour, typography, spacing, elevation, motion, breakpoints |
| Atoms | Provide a single interface or structural primitive | Button, Input, Icon, Badge, DatePicker, Box, Stack, Grid |
| Molecules | Coordinate independently meaningful elements to fulfil one cohesive interface function | FormField, SearchControl, structured Card, Pagination |
| Organisms | Represent a distinct interface region supporting a broader user activity or multiple coordinated interface functions | NavigationBar, LoginForm, DataTable, FilterPanel |
| Templates | Define a reusable structural arrangement of major view regions, independent of contextual content | DashboardLayout, ListingLayout, MasterDetailLayout |
| Pages | Represent concrete contextual application views supporting specific user objectives | CustomerDashboard, AccountSettings, ProductDetails |

### Foundations

Foundations govern the visual and behavioural vocabulary of the system. They include tokens, accessibility conventions, layout rules and other design constraints. They are not React components.

### Atoms

An atom is the lowest meaningful abstraction for a given interface or structural concept within the system. It need not be technically indivisible.

An atom may encapsulate sophisticated rendering, interaction logic or internal layout so long as it exposes one cohesive primitive.

- **Interface primitives:** individual controls, display elements and indicators.
- **Structural primitives:** generic containment, arrangement, sizing, positioning, separation or visual surfaces, independent of the meaning of their supplied content.

An IconButton may be composed of Button and Icon and remain an atom. A DatePicker may remain an atom if its public contract represents a single input control.

A plain Input is an atom; a composition that owns the label, field control, validation feedback and supporting instructions is a FormField molecule.

### Molecules

A molecule coordinates distinct semantic interface elements into a single cohesive interface function. It exposes a composition contract rather than merely encapsulating implementation details.

For example, a SearchControl coordinates a search field and submission controls. A FormField coordinates input, labelling and feedback.

### Organisms

An organism owns or coordinates a recognisable interface region that supports a broader activity. It may coordinate several interface functions, be domain-agnostic or domain-specific, and be reused widely or narrowly.

A LoginForm is an organism in this system: it coordinates credential fields, validation and submission. A DataTable with sorting, filtering, selection and pagination is an organism.

### Templates

A template establishes page- or view-level structural relationships between interface regions. It may supply named slots, layout rules and responsive arrangements but is independent of concrete contextual content.

A generic Grid is not a template merely because it arranges content. A DashboardLayout with designated navigation, header and main workspace regions is a template.

### Pages

A page is a concrete application view. It instantiates components and layouts with contextual data, content and behaviour. It may have multiple states and need not correspond one-to-one with a URL or route.

## 4. Containers and composition

Container is a responsibility, not a separate atomic level.

| Container contract | Classification |
| --- | --- |
| Box, Stack, Inline, Grid, Container, Surface, Spacer, Divider | Atom: generic structural primitive |
| Card with defined header, body and action relationships | Molecule: cohesive semantic composition |
| DashboardPanel coordinating metrics and controls | Organism: functional interface region |
| ApplicationShell defining major view regions | Template: view-level structure |

A Card exposing only generic visual containment is an atom, even if its children are arbitrarily complex. Names alone do not determine classification.

### Owned composition

When a component directly incorporates, imports or explicitly depends on another component as part of its implementation, the relationship is owned composition.

- Owned dependencies must be on components at the same or a lower atomic level.
- Same-level dependencies must be acyclic.
- Intermediate levels may be bypassed.
- Components may be composed recursively from other components of the same classification; recursive implementation must still terminate.
- Private implementation details do not require independent classification or extraction.

### Delegated composition

When a consumer supplies content through children, generic slots or render properties, the receiving component does not acquire an atomic dependency solely by rendering that content.

For example:

```tsx
<Stack>
  <NavigationBar />
  <ProductCatalogue />
  <Footer />
</Stack>
```

Stack remains an atom. Its consumer owns the composition of the organisms. Stack must not import those organisms, require their specific types, or otherwise depend on their contracts.

Higher-level components may be supplied to lower-level components through delegated composition where the lower-level component remains independent of their semantics.

## 5. Classification procedure

Apply the following questions in order to the component's declared public contract, not its name or JSX structure.

1. Does it instantiate a concrete contextual application view? **Page.**
2. Does it define a reusable structural arrangement of major view regions? **Template.**
3. Does it coordinate a distinct interface region supporting a broader activity or multiple interface functions? **Organism.**
4. Does it expose a single interface control, display element or generic structural primitive? **Atom.**
5. Does it coordinate distinct semantic elements to perform one interface function? **Molecule.**
6. Otherwise, clarify its semantic responsibility before proceeding.

For ambiguous cases, consult established precedents and document the chosen classification. Escalate genuinely novel or consequential ambiguities instead of silently changing the taxonomy.

Do not reclassify a component because its private implementation changes. Reassess classification when its public semantic responsibility changes.

### Independent architectural dimensions

Record these separately where useful:

- **Atomic classification:** atom, molecule, organism, template or page.
- **Domain coupling:** domain-agnostic or domain-specific.
- **Reuse scope:** cross-product, application, feature or local.
- **Responsibilities:** presentation, interaction, layout and/or orchestration.

A feature-specific risk indicator can be an atom; a generic navigation system can be an organism. Domain-agnostic components must not acquire dependencies on domain-specific components. Generic content slots do not violate this rule.

Atomic classification alone does not dictate physical filesystem placement. Shared design system code and domain-specific feature code must remain appropriately separated.

## 6. Design foundations and tokens

Maintain one authoritative set of design token definitions consumed by the implementation. Do not manually maintain parallel token collections.

Distinguish:

- **Primitive tokens:** palette values, spacing scale, font families, type scale, radii, shadow values and motion durations.
- **Semantic tokens:** purpose-driven mappings such as surface, foreground, muted text, border, primary action, focus, error, success and spacing roles.
- **Component tokens:** introduce selectively where stable component-specific semantic roles cannot reasonably be expressed through shared tokens.

Components should consume semantic tokens wherever appropriate. Avoid arbitrary visual values and adhoc one-off styles in production components unless the exception is justified and documented.

Define responsive behaviour and supported themes from actual project needs. Do not presume dark mode, a particular brand identity or a specific visual style without approval.

Expose the foundations in Storybook, including colour roles, typography, spacing, surface treatments and interaction states. Demonstrate combinations and contrast, not just isolated values.

## 7. Component contracts and governance

Before introducing a reusable component, search existing components and patterns. Prefer composition and extending an established contract where appropriate over duplication.

For shared components, document:

- Semantic responsibility, classification and intended reuse scope.
- Public API, variants and supported states.
- Relevant interaction, accessibility and responsive requirements.
- Composition and layout contracts.
- Invariants and constraints.
- Representative examples.

Example:

```yaml
component: FormField
classification: molecule
domain: domain-agnostic
reuse_scope: cross-product
responsibilities:
  - presentation
  - layout
semantic_responsibility: >
  Coordinates a field control, its label, instructions and validation feedback.
states:
  - default
  - required
  - invalid
  - disabled
invariants:
  - Uses approved semantic design tokens.
  - Exposes an accessible label and associates relevant feedback with the control.
  - Supports arbitrary compatible field controls without importing domain components.
```

Do not introduce speculative abstractions, variants or configuration options without a demonstrated need. Do not change a shared component to accommodate a single screen without evaluating its existing consumers.

## 8. Storybook: the living design system

Use Storybook to render the actual reusable components consumed by the application, rather than separate representations of them.

Organise the catalogue using an appropriate navigation structure, for example:

- Foundations
- Atoms / Interface
- Atoms / Structural
- Molecules
- Organisms
- Templates
- Pages (representative application views)
- Experiments (unapproved visual directions and prototypes)

The Storybook hierarchy need not mirror the physical source tree.

For approved reusable components, stories must cover relevant variants, meaningful states, realistic content and applicable accessibility or interaction behaviours. Include edge cases such as long text and narrow viewports where they affect the contract. Use fixtures and mocks rather than live production services or sensitive data.

Use complete-screen stories to review component composition and realistic user experiences. Storybook is the component and screen prototyping surface; use a running application or dedicated prototype when reviewing multi-page journeys or routing behaviour that Storybook cannot adequately represent.

Use automated accessibility checks, interaction tests and visual regression baselines where meaningful. Automated checks do not replace rendered visual review, keyboard testing or user validation.

## 9. UX and visual design workflow

Proceed iteratively; do not conflate design discovery with production implementation.

1. **Understand the problem:** establish target users, user objectives, tasks, environment, constraints and relevant business requirements.
2. **UX architecture:** define user journeys, information architecture, navigation, interaction patterns and important interface states.
3. **Wireframes:** create low-fidelity executable prototypes with realistic content; validate structure and interaction before investing in visual polish.
4. **Art direction:** explore meaningfully different visual directions on the same representative screen or workflow. Compare their typography, density, colour, visual hierarchy, layout and interaction treatment.
5. **Approval:** present alternatives in a rendered review environment and obtain human approval of direction.
6. **System extraction:** identify foundational tokens, generic primitives and recurring semantic patterns from approved designs.
7. **High-fidelity prototypes:** compose representative screens in Storybook using the actual design system, with mocked application data.
8. **Independent review:** inspect rendered screens and test interactions, accessibility, responsive behaviour and conformance to approved specifications.
9. **Production implementation:** integrate application behaviour using approved components, stories and contracts. Extend the design system only as new requirements justify it.

Maintain a separate experimental area. Experiments may use temporary styles, alternative components and divergent visual directions; they must not be imported by production modules or silently become approved standards. Promote successful experiments through review, token extraction, implementation and validation.

## 10. Agent responsibilities

These are distinct responsibilities, not a requirement to run a separate model or agent for every step.

| Role | Deliverables |
| --- | --- |
| UX architect | User journeys, information architecture, interaction specifications, wireframes |
| Art director | Visual alternatives, rationale and approved art direction |
| Design system architect | Tokens, component catalogue, classification decisions and contracts |
| UI designer | Executable screen prototypes using the system |
| Frontend engineer | Production components, Storybook stories, tests and integrations |
| Design reviewer | Independent findings against requirements, approved visual direction and rendered behaviour |

The authoring and reviewing responsibilities must be performed separately for consequential changes. Give reviewers the applicable requirements, approved decisions, component contracts, rendered screenshots and test results.

Reviewers should distinguish objective defects from subjective judgments and explain findings in actionable terms. Human owners retain authority over aesthetic direction and material product decisions.

## 11. Kickoff instructions for Cursor

Use this document as the governing baseline. Review the current repository before making structural changes.

### Phase A — Assess and propose

- Inspect the project's framework, package manager, styling architecture, existing components, Storybook configuration, tests and project-level agent instructions.
- Identify conflicts or gaps relative to this specification.
- Identify the minimum set of representative screens or journeys needed to exercise the system. If the application requirements are unavailable, ask for them rather than inventing a product.
- Propose the repository boundaries, token strategy, Storybook organisation, prototype isolation and validation approach.
- Record open decisions and assumptions. Obtain approval before establishing an application-specific visual identity or making material architecture changes.

### Phase B — Establish the workflow

- Configure or extend Storybook and the minimum browser/accessibility testing capabilities required.
- Establish the experimental prototyping area and enforce its isolation from production code.
- Build the representative wireframes and competing art directions.
- Obtain approval before promoting a direction into the production design system.

### Phase C — Deliver the first vertical slice

- Implement the approved tokens and only the primitives and patterns required for the selected screens.
- Document their component contracts and classification.
- Add representative stories, screen prototypes and applicable automated checks.
- Inspect the rendered results at relevant viewport sizes.
- Record the decisions and resolve defects identified by independent review.
- Demonstrate how further screens will be composed and where extensions belong.

### Initial acceptance criteria

- Storybook runs using the repository's documented development command.
- The authoritative design tokens are consumed by production components and visible in Storybook.
- Representative approved screens are executable using real components and mock data.
- Component classification and dependencies conform to this specification.
- Experiments cannot silently become production dependencies.
- Relevant interaction and accessibility checks pass, with any unresolved limitations documented.
- Visual review confirms the approved direction is consistently applied.
- Another agent can understand the design system and compose a new screen using the documented constraints, contracts and examples.

Do not treat this kickoff as an instruction to generate the entire application or a comprehensive component library in one pass. Establish the smallest coherent system, validate it and evolve it against real needs.
