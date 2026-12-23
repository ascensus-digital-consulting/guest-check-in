import type { Meta, StoryObj } from '@storybook/nextjs-vite';

// Tailwind's default shadow scale. shadcn's popover uses shadow-md.
const SHADOWS = ['shadow-xs', 'shadow-sm', 'shadow-md', 'shadow-lg', 'shadow-xl', 'shadow-2xl'];

function Elevation() {
  return (
    <div className="flex flex-wrap gap-8 p-4">
      {SHADOWS.map((shadow) => (
        <figure key={shadow} className="grid justify-items-center gap-3">
          <div className={`size-24 rounded-lg bg-card ${shadow}`} />
          <figcaption className="font-mono text-xs text-muted-foreground">{shadow}</figcaption>
        </figure>
      ))}
    </div>
  );
}

const meta = {
  title: 'Foundations/Elevation',
  component: Elevation,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Elevation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Scale: Story = {};
