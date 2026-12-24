import type { Meta, StoryObj } from '@storybook/nextjs-vite';

// Product steps currently used on the iPad canvas. Each step is a multiple of --spacing.
const PRODUCT_STEPS = [
  { step: 2, use: 'Button gap' },
  { step: 3, use: 'Field inset, FormField gap' },
  { step: 6, use: 'Button padding, Checkbox size, waiver paragraph gap' },
  { step: 8, use: 'Form and section stacks' },
  { step: 12, use: 'Control height, page gutter y' },
  { step: 16, use: 'Page gutter x, page column gap' },
  { step: 24, use: 'Textarea min height' },
  { step: 48, use: 'Welcome logo size' },
] as const;

const ROLES = [
  {
    token: '--control-height',
    use: 'Button and Input height. iPad touch target.',
  },
  {
    token: '--field-inset',
    use: 'Input and Textarea padding.',
  },
  {
    token: '--page-gutter-x',
    use: 'Horizontal page padding.',
  },
  {
    token: '--page-gutter-y',
    use: 'Vertical page padding.',
  },
  {
    token: '--panel-padding',
    use: 'Padding inside a Panel.',
  },
] as const;

function Spacing() {
  return (
    <div className="grid gap-10">
      <section className="grid gap-3">
        <h2 className="text-lg font-semibold">Base</h2>
        <p className="text-base text-muted-foreground">
          Every spacing utility is a multiple of --spacing. Change it in
          tokens.css.
        </p>
        <div className="flex items-center gap-4 text-sm">
          <code className="w-28 font-mono text-muted-foreground">
            --spacing
          </code>
          <span
            aria-hidden="true"
            className="h-4 rounded-sm bg-primary"
            style={{ width: 'var(--spacing)' }}
          />
        </div>
      </section>

      <section className="grid gap-3">
        <h2 className="text-lg font-semibold">Product scale</h2>
        <p className="text-base text-muted-foreground">
          Steps currently used on the check-in canvas. Catalogue chrome may use
          other steps from the same scale.
        </p>
        <ul className="grid gap-2">
          {PRODUCT_STEPS.map(({ step, use }) => (
            <li key={step} className="flex items-center gap-4 text-sm">
              <code className="w-28 font-mono text-muted-foreground">
                {step} (p-{step})
              </code>
              <span
                aria-hidden="true"
                className="h-4 rounded-sm bg-primary"
                style={{ width: `calc(var(--spacing) * ${step})` }}
              />
              <span className="text-muted-foreground">{use}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-3">
        <h2 className="text-lg font-semibold">Roles</h2>
        <p className="text-base text-muted-foreground">
          Shared values. Components consume these tokens so a role can change in
          one place.
        </p>
        <ul className="grid gap-3">
          {ROLES.map(({ token, use }) => (
            <li key={token} className="grid gap-2">
              <div className="flex items-center gap-4 text-sm">
                <code className="w-44 font-mono">{token}</code>
                <span className="text-muted-foreground">{use}</span>
              </div>
              <span
                aria-hidden="true"
                className="h-4 rounded-sm bg-primary"
                style={{ width: `var(${token})` }}
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const meta = {
  title: 'Foundations/Spacing',
  component: Spacing,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Spacing>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Scale: Story = {};
