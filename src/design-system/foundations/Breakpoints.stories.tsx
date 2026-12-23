import type { Meta, StoryObj } from '@storybook/nextjs-vite';

// Tailwind's default breakpoints. The review checklist uses 375, 768 and 1280 pixels wide.
const BREAKPOINTS = [
  { name: 'sm', min: '40rem (640px)' },
  { name: 'md', min: '48rem (768px)' },
  { name: 'lg', min: '64rem (1024px)' },
  { name: 'xl', min: '80rem (1280px)' },
  { name: '2xl', min: '96rem (1536px)' },
];

function Breakpoints() {
  return (
    <div className="grid gap-8">
      <section className="grid gap-3">
        <h2 className="text-lg font-semibold">Live breakpoint</h2>
        <p className="text-sm text-muted-foreground">Resize the Storybook window to see the active breakpoint.</p>
        <div className="rounded-md border border-border p-4 text-sm font-medium">
          <p className="sm:hidden">Below sm (under 640px)</p>
          <p className="hidden sm:block md:hidden">sm (640px and up)</p>
          <p className="hidden md:block lg:hidden">md (768px and up)</p>
          <p className="hidden lg:block xl:hidden">lg (1024px and up)</p>
          <p className="hidden xl:block 2xl:hidden">xl (1280px and up)</p>
          <p className="hidden 2xl:block">2xl (1536px and up)</p>
        </div>
      </section>

      <section className="grid gap-3">
        <h2 className="text-lg font-semibold">Scale</h2>
        <table className="w-full max-w-md border-collapse text-left text-sm">
          <thead>
            <tr className="text-muted-foreground">
              <th className="pb-2 pr-4 font-medium">Name</th>
              <th className="pb-2 font-medium">Minimum width</th>
            </tr>
          </thead>
          <tbody>
            {BREAKPOINTS.map((bp) => (
              <tr key={bp.name} className="border-t border-border">
                <td className="py-2 pr-4 font-mono">{bp.name}</td>
                <td className="py-2">{bp.min}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

const meta = {
  title: 'Foundations/Breakpoints',
  component: Breakpoints,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Breakpoints>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Scale: Story = {};
