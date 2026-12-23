import type { Meta, StoryObj } from '@storybook/nextjs-vite';

// Radius scale is derived from --radius (tokens.css). The base radius is 0.625rem.
const RADII = ['rounded-sm', 'rounded-md', 'rounded-lg', 'rounded-xl', 'rounded-2xl', 'rounded-3xl', 'rounded-4xl'];

function Radius() {
  return (
    <div className="flex flex-wrap gap-6">
      {RADII.map((radius) => (
        <figure key={radius} className="grid justify-items-center gap-2">
          <div className={`size-20 border-2 border-primary bg-muted ${radius}`} />
          <figcaption className="font-mono text-xs text-muted-foreground">{radius}</figcaption>
        </figure>
      ))}
    </div>
  );
}

const meta = {
  title: 'Foundations/Radius',
  component: Radius,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Radius>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Scale: Story = {};
