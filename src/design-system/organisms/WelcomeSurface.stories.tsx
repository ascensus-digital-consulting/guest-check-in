import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { WelcomeSurface } from './WelcomeSurface';

const meta = {
  title: 'Organisms/WelcomeSurface',
  component: WelcomeSurface,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof WelcomeSurface>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('heading', {
        name: 'Welcome to Richmond Rod and Gun Club',
      }),
    ).toBeVisible();
  },
};

export const UnreadableScan: Story = {
  args: {
    viewModel: {
      error: 'That scan could not be read. Scan a US driving licence again.',
      onArm: fn(),
    },
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByText(
        'That scan could not be read. Scan a US driving licence again.',
      ),
    ).toBeVisible();
    await userEvent.click(
      canvas.getByRole('button', { name: 'Arm the scanner' }),
    );
    await expect(args.viewModel?.onArm).toHaveBeenCalled();
  },
};
