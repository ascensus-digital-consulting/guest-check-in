import type { Meta, StoryObj } from '@storybook/nextjs-vite';

// Tailwind's default spacing scale: each step is a multiple of --spacing (0.25rem).
const STEPS = [0, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 16];

function Spacing() {
  return (
    <ul className="grid gap-2">
      {STEPS.map((step) => (
        <li key={step} className="flex items-center gap-4 text-sm">
          <code className="w-24 font-mono text-muted-foreground">{step} (p-{step})</code>
          <span
            aria-hidden="true"
            className="h-4 rounded-sm bg-primary"
            style={{ width: `calc(var(--spacing) * ${step})` }}
          />
        </li>
      ))}
    </ul>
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
