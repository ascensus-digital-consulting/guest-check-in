import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, within } from 'storybook/test';
import { Heading } from './Heading';

const meta = {
  title: 'Atoms/Content/Heading',
  component: Heading,
  args: { children: 'Check-in complete' },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('heading', { name: 'Check-in complete' }),
    ).toBeVisible();
  },
};

export const LongTitle: Story = {
  args: {
    children:
      'Welcome to Richmond Rod and Gun Club, a deliberately long heading that should wrap cleanly',
  },
};
