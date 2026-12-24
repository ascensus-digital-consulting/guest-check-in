import type { Meta, StoryObj } from '@storybook/nextjs-vite';

// Focus treatment shared by the base controls: a border and ring in the ring token.
// Press Tab to move focus between the examples.
function Focus() {
  const focusable =
    'h-(--control-height) rounded-lg border border-input bg-transparent px-(--field-inset) text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50';

  return (
    <div className="grid gap-6">
      <p className="text-base text-muted-foreground">
        Tab through these to check the focus ring.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          className={`${focusable} bg-primary text-primary-foreground`}
        >
          Primary action
        </button>
        <button
          type="button"
          className={`${focusable} bg-secondary text-secondary-foreground`}
        >
          Secondary action
        </button>
        <input
          type="text"
          placeholder="Text field"
          className={`${focusable} w-56 placeholder:text-muted-foreground`}
        />
      </div>
    </div>
  );
}

const meta = {
  title: 'Foundations/Focus',
  component: Focus,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Focus>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ring: Story = {};
