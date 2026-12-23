import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const SEMANTIC_TOKENS = [
  'background',
  'foreground',
  'primary',
  'primary-foreground',
  'secondary',
  'secondary-foreground',
  'muted',
  'muted-foreground',
  'accent',
  'accent-foreground',
  'destructive',
  'border',
  'input',
  'ring',
] as const;

function Swatches() {
  return (
    <ul className="grid gap-3">
      {SEMANTIC_TOKENS.map((name) => (
        <li key={name} className="flex items-center gap-3 text-sm">
          <span
            aria-hidden="true"
            className="size-8 rounded-md border border-border"
            style={{ background: `var(--${name})` }}
          />
          <code>--{name}</code>
        </li>
      ))}
    </ul>
  );
}

const meta = {
  title: 'Foundations/Colour',
  component: Swatches,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Swatches>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SemanticTokens: Story = {};
