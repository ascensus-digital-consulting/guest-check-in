import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { CheckInCompleteSurface } from './CheckInCompleteSurface';

const meta = {
  title: 'Organisms/CheckInCompleteSurface',
  component: CheckInCompleteSurface,
  parameters: { layout: 'fullscreen' },
  args: {
    onDone: fn(),
  },
} satisfies Meta<typeof CheckInCompleteSurface>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Confirmation: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('heading', { name: 'Guest is now checked in' }),
    ).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Done' })).toBeVisible();
  },
};

export const Done: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Done' }));
    await expect(args.onDone).toHaveBeenCalled();
  },
};
