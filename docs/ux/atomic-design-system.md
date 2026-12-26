# Atomic Design System

Status: Initial specification

## 1. Purpose

A maintainable, code-native design system that can be built and extended directly by engineers and AI agents. This system applies Brad Frost's Atomic Design: atoms, molecules, organisms, templates, and pages as a language for interface design systems. Atomic Design is a shared language for semantic responsibility and abstraction boundaries, not a measure of implementation complexity.

The parent product frame is `docs/atomic-product-development.md`. Frost's published method is the interface system. It is not the owner's Atomic Engineering sequence of patterns, primitives, packages, and products.

## 1.1 Vocabulary

These words have one meaning in this system. Do not reuse them for a second role.

| Term    | Meaning                                                                                                                                                                         |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Canvas  | The iPad landscape viewport: 1180 × 820 CSS pixels.                                                                                                                             |
| Page    | A Next.js route and the application view that provides the view model. This kiosk has one page.                                                                                 |
| Surface | An organism that occupies the canvas and presents one step of the check-in journey. The page shows one Surface at a time. Examples: `WelcomeSurface`, `CheckInCompleteSurface`. |
| Panel   | A content atom that draws a styled container: background, border or shadow.                                                                                                     |

## 2. Principles

- Code is the source of truth for design tokens, components and behaviour.
- Storybook is the living catalogue. It renders the actual components the app uses.
- Git versions the system, its specifications and its design decisions.
- Build incrementally against real surfaces. Do not build a speculative component library.
- Approved design decisions constrain production work. Visual identity and material changes to design conventions need explicit owner sign-off.
- shadcn/ui is a starting point for accessible implementation, not an imposed visual identity.
- Components are dumb. They render from props. Event handlers arrive as props so they can be mocked.
- Pages provide a view model structured like the page's component hierarchy. Each component binds to its sub-view model.
- Once a component exists, its props are locked. Extend behaviour by wrapping.

Stack: React, TypeScript, Next.js, Tailwind CSS, shadcn/ui, Storybook, Playwright. Check existing dependencies and conventions before adding tooling.

## 3. Atomic levels

Classify by a component's externally observable semantic responsibility and public contract. Child count, complexity, reuse frequency and name do not determine classification.

| Level       | Responsibility                                                             | Examples                                                |
| ----------- | -------------------------------------------------------------------------- | ------------------------------------------------------- |
| Foundations | Design primitives and conventions. Not React components.                   | Colour, typography, spacing, elevation, motion, canvas  |
| Atoms       | A single content or layout primitive. May encapsulate complex internals.   | Button, Input, Badge, DatePicker, Box, Stack, Grid      |
| Molecules   | Coordinates distinct elements into one cohesive interface function.        | FormField, SearchControl, Card with header/body/actions |
| Organisms   | A distinct interface region supporting a broader user activity.            | NavigationBar, LoginForm, DataTable, WelcomeSurface     |
| Templates   | Structural arrangement of major view regions, independent of content.      | DashboardLayout, MasterDetailLayout                     |
| Pages       | A concrete application view that provides its component tree's view model. | CustomerDashboard, AccountSettings                      |

Boundary cases:

- IconButton (Button plus Icon) is an atom. A plain Input is an atom. Input plus label, feedback and instructions is a FormField molecule.
- A Card with only a visual panel is a content atom. A Card with defined header, body and action relationships is a molecule.
- A Surface is an organism. It occupies the canvas for one journey step. Pages own the route and the view model. Panels are styled container atoms.
- A generic Grid is not a template. A DashboardLayout with named navigation, header and workspace regions is.

### Atom types

Both types are atoms. Each exposes one primitive. The type affects documentation and Storybook grouping, not the atom level.

- **Content atoms:** anything the user sees or operates. They draw something of their own: a visual, text or behaviour. Examples: Button, Input, Icon, Badge, Checkbox, DatePicker, Panel, Divider.
- **Layout atoms:** draw nothing of their own. They decide where children go and how big they are. Examples: Box, Stack, Inline, Grid, Container, Spacer.

Test: does the atom draw anything of its own? Yes means content. No means layout.

A layout atom must render the same way whatever content it contains. It must not accept visual props such as background, border or shadow. A styled container is a Panel, which is a content atom.

### Surfaces

A Surface is an organism. It fills the canvas and presents one step of the check-in journey. `AppRoot` shows one Surface at a time. The kiosk stays on one route while Surfaces change. A Panel remains the styled container atom.

### Classification procedure

Apply these in order to the public contract:

1. Instantiates a concrete contextual view? **Page.**
2. Defines a reusable arrangement of major view regions? **Template.**
3. Coordinates a distinct interface region or multiple interface functions? **Organism.**
4. Exposes a single content or layout primitive? **Atom.**
5. Coordinates distinct semantic elements for one interface function? **Molecule.**
6. Otherwise, clarify the semantic responsibility before proceeding.

Reassess a classification only when the public responsibility changes, not when internals change. Escalate novel ambiguities rather than silently changing the taxonomy.

Each shared component also records its domain coupling (agnostic or specific) and reuse scope (cross-product, application, feature or local). Domain-agnostic components must never depend on domain-specific ones. Generic content slots do not count as dependencies.

## 4. Composition

**Owned composition**: a component imports or depends on another as part of its implementation.

- Dependencies must be at the same level or lower. Intermediate levels may be skipped.
- Same-level dependencies must be acyclic.
- Recursive composition within one level must terminate.
- Private internals need no separate classification.

**Delegated composition**: a consumer supplies content through children, slots or render props. The receiving component gains no dependency by rendering it.

```tsx
<Stack>
  <NavigationBar />
  <ProductCatalogue />
</Stack>
```

Stack remains an atom. It must not import organisms or depend on their types.

## 5. Tokens

Maintain one authoritative set of token definitions, consumed directly by the implementation. Never maintain a parallel token collection.

- **Primitive:** palette, spacing scale, font families, type scale, radii, shadows, motion durations.
- **Semantic:** purpose mappings such as background, foreground, muted, border, primary, focus, error and success.
- **Component:** only where a stable component-specific role cannot be expressed semantically.

Components consume semantic tokens. Avoid arbitrary values and one-off styles unless the exception is justified and documented. Do not assume dark mode, a brand or a visual style without approval.

Storybook foundations show colour roles, typography, spacing, panels and interaction states, including combinations and contrast.

The application runs only on iPad in landscape. The design canvas is 1180 × 820 CSS pixels. Do not add breakpoints or layouts for other viewports.

## 6. Component contracts

Search existing components before creating one. Reuse an established contract. If a surface needs more than an existing component provides, wrap that component. Leave the original props unchanged.

Each shared component has a colocated `<Name>.mdx` file, next to its code and stories, documenting:

- Classification, domain coupling, reuse scope and responsibilities
- Semantic responsibility
- Public API, variants and states
- Accessibility requirements for the iPad landscape canvas
- Composition and layout constraints
- Invariants and representative examples

Do not repeat props in the MDX. Storybook generates them from the TypeScript types. Invariants that can be checked become interaction tests in the component's stories, so the rule is enforced, not only written down.

Example, for a molecule:

```mdx
# FormField

- **Classification:** molecule
- **Domain:** domain-agnostic
- **Reuse scope:** cross-product
- **Responsibilities:** presentation, layout
- **Semantic responsibility:** Coordinates a field control, its label, instructions and validation feedback.
- **States:** default, required, invalid, disabled

## Invariants

- Uses semantic design tokens.
- Exposes an accessible label and associates feedback with the control.
- Supports any compatible field control without importing domain components.
```

Do not add variants, abstractions or configuration without a demonstrated need. Before wrapping or composing a shared component for one surface, check its other consumers.

Once a component exists, its public props are locked. Wrap it to add behaviour, so the original component stays closed to modification and open to extension through composition.

Refactoring may extract common functionality into a potentially non-public component when the original component is comprehensively covered by tests, and those tests confirm the public contract is unchanged.

### Base components

Base components are shadcn source files imported into `src/design-system/base/`. They are a chassis, not our design system.

- Never edit a base file. Changing one is a bug in our process.
- Create our own component by wrapping the base component in `src/design-system/atoms/`, with a colocated `<Name>.mdx`.
- Wrappers own the public API. Extend our components by wrapping them. Leave an existing component's props unchanged.
- To update a base component, re-run `shadcn add` and review the diff. Base components that are not wrapped are not used by the application.

## 6.1 Dumb components and view models

All components are dumb. They present the data and handlers they receive.

If a component needs an event handler, that handler is a prop.

A page provides one view model. That view model is structured in the same way as the component hierarchy on the page, so sub-view models can be passed down. Each component binds to the view model it receives. That binding is the abstraction used for testing and compartmentalization.

## 7. Storybook

Storybook renders the real components. Sidebar groups, in order:

1. Foundations
2. Atoms / Content
3. Atoms / Layout
4. Molecules
5. Organisms
6. Templates
7. Pages (representative application views)

The hierarchy need not mirror the source tree.

Stories for each shared component cover its variants, meaningful states, realistic content, edge cases (long text) and applicable accessibility or interaction behaviour. Review every story on the iPad landscape canvas. Use fixtures and mocks, never live services or sensitive data.

Complete-surface stories review composition. Use the running app for multi-page journeys or routing that Storybook cannot represent.

Automated checks (accessibility, interaction tests, visual regression) complement rendered review and keyboard testing. They do not replace them.

## 8. Workflow

1. Define the problem: users, tasks, constraints and required surface states.
2. Build wireframes as mocked, executable prototypes in Storybook.
3. Extract tokens, primitives and patterns from the design.
4. Build production components with stories, contracts and checks.
5. Review rendered surfaces, interactions and accessibility against the contract on the iPad landscape canvas.

## 9. Acceptance criteria

- `npm run storybook` runs.
- Production components consume the tokens, and the tokens are visible in Storybook.
- Representative surfaces run with real components and mock data.
- Classification and dependencies follow this specification.
- Interaction and accessibility checks pass. Unresolved limitations are documented.
- A new surface can be composed from the documented contracts and examples.

Build the smallest coherent system and evolve it against real needs. Do not generate the whole application or a full component library in one pass.
