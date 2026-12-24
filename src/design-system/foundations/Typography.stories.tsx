import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const SIZES = [
  'text-xs',
  'text-sm',
  'text-base',
  'text-lg',
  'text-xl',
  'text-2xl',
  'text-3xl',
  'text-4xl',
];
const WEIGHTS = ['font-normal', 'font-medium', 'font-semibold', 'font-bold'];

function Typography() {
  return (
    <div className="grid gap-10">
      <section className="grid gap-3">
        <h2 className="text-lg font-semibold">Sans (font-sans, Geist)</h2>
        <p className="text-base text-muted-foreground">
          Text boxes trim to cap height and baseline, so a layout gap is the
          visible space between lines. Wrapped lines keep the scale line-height.
        </p>
        {SIZES.map((size) => (
          <p key={size} className={size}>
            The quick brown fox jumps over the lazy dog.{' '}
            <span className="font-mono text-sm text-muted-foreground">
              {size}
            </span>
          </p>
        ))}
      </section>

      <section className="grid gap-3">
        <h2 className="text-lg font-semibold">Weights</h2>
        {WEIGHTS.map((weight) => (
          <p key={weight} className={`text-xl ${weight}`}>
            Guest check-in{' '}
            <span className="font-mono text-sm text-muted-foreground">
              {weight}
            </span>
          </p>
        ))}
      </section>

      <section className="grid gap-3">
        <h2 className="text-lg font-semibold">Mono (font-mono, Geist Mono)</h2>
        <p className="font-mono text-sm">
          --primary: var(--color-brand-green-700);
        </p>
      </section>
    </div>
  );
}

const meta = {
  title: 'Foundations/Typography',
  component: Typography,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Typography>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Scale: Story = {};
