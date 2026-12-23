import type { Meta, StoryObj } from '@storybook/nextjs-vite';

// Tailwind's default durations. Users who ask for reduced motion get near-instant
// transitions from the baseline in globals.css, so these demos are only a reference.
const DURATIONS = ['duration-75', 'duration-100', 'duration-150', 'duration-200', 'duration-300', 'duration-500', 'duration-700', 'duration-1000'];

function Motion() {
  return (
    <div className="grid gap-8">
      <section className="grid gap-3">
        <h2 className="text-lg font-semibold">Durations</h2>
        <p className="text-sm text-muted-foreground">Hover each box to see the colour change.</p>
        <ul className="grid gap-2">
          {DURATIONS.map((duration) => (
            <li key={duration} className="flex items-center gap-4 text-sm">
              <code className="w-28 font-mono text-muted-foreground">{duration}</code>
              <span
                className={`inline-flex h-8 w-40 items-center justify-center rounded-md bg-muted text-sm transition-colors hover:bg-primary hover:text-primary-foreground ${duration}`}
              >
                Hover me
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const meta = {
  title: 'Foundations/Motion',
  component: Motion,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Motion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Durations: Story = {};
