import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { CheckInCompleteSurface } from './CheckInCompleteSurface';

const meta = {
  title: 'Organisms/CheckInCompleteSurface',
  component: CheckInCompleteSurface,
  parameters: { layout: 'fullscreen' },
  args: {
    viewModel: {
      guestName: 'Alex Chen',
      onDone: fn(),
    },
  },
} satisfies Meta<typeof CheckInCompleteSurface>;

export default meta;
type Story = StoryObj<typeof meta>;

export const GuestConfirmation: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('heading', { name: 'Alex Chen is now checked in' }),
    ).toBeVisible();
    await expect(canvas.queryByText(/Waiver previously signed on/)).toBeNull();
    await expect(canvas.getByRole('button', { name: 'Done' })).toBeVisible();
  },
};

export const StaffConfirmation: Story = {
  args: {
    viewModel: {
      guestName: 'Alex Chen',
      note: 'Waiver previously signed on 18 June 2026.',
      onDone: fn(),
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('heading', { name: 'Alex Chen is now checked in' }),
    ).toBeVisible();
    await expect(
      canvas.getByText('Waiver previously signed on 18 June 2026.'),
    ).toBeVisible();
  },
};

export const LongName: Story = {
  args: {
    viewModel: {
      guestName: 'Alexandria Catherine Montgomery-Chen',
      onDone: fn(),
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('heading', {
        name: 'Alexandria Catherine Montgomery-Chen is now checked in',
      }),
    ).toBeVisible();
  },
};

export const Done: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Done' }));
    await expect(args.viewModel.onDone).toHaveBeenCalled();
  },
};
