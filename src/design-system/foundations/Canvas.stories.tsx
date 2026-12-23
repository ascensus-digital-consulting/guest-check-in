import type { Meta, StoryObj } from '@storybook/nextjs-vite';

// The only supported canvas: iPad in landscape. 1180 × 820 CSS pixels
// matches iPad (10th generation) and iPad Air 11-inch.
const CANVAS = {
  name: 'iPad landscape',
  width: '1180px',
  height: '820px',
};

function Canvas() {
  return (
    <div className="grid gap-6">
      <section className="grid gap-3">
        <h2 className="text-lg font-semibold">Target canvas</h2>
        <p className="text-base text-muted-foreground">
          Layouts are designed for this size only. Storybook opens every story in this viewport.
        </p>
        <dl className="grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-base">
          <dt className="text-muted-foreground">Device</dt>
          <dd>{CANVAS.name}</dd>
          <dt className="text-muted-foreground">Width</dt>
          <dd className="font-mono">{CANVAS.width}</dd>
          <dt className="text-muted-foreground">Height</dt>
          <dd className="font-mono">{CANVAS.height}</dd>
        </dl>
      </section>
      <div
        aria-hidden="true"
        className="rounded-md border border-border bg-muted"
        style={{ width: CANVAS.width, height: CANVAS.height, maxWidth: '100%' }}
      />
    </div>
  );
}

const meta = {
  title: 'Foundations/Canvas',
  component: Canvas,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Canvas>;

export default meta;
type Story = StoryObj<typeof meta>;

export const IPadLandscape: Story = {};
