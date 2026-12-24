import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, within } from 'storybook/test';
import { Panel } from './Panel';

const meta = {
  title: 'Atoms/Content/Panel',
  component: Panel,
  args: {
    children: 'Panel content sits on a bordered card surface.',
  },
} satisfies Meta<typeof Panel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByText('Panel content sits on a bordered card surface.'),
    ).toBeVisible();
  },
};

export const LongContent: Story = {
  args: {
    children:
      'A deliberately long panel body that should wrap cleanly inside the styled container without overflowing the iPad landscape canvas.',
  },
};
