import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, userEvent, within } from 'storybook/test';
import { AppRoot } from './AppRoot';

const meta = {
  title: 'Organisms/AppRoot',
  component: AppRoot,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AppRoot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {
  args: {
    viewModel: { screen: 'welcome' },
  },
};

export const CheckInComplete: Story = {
  args: {
    viewModel: {
      screen: 'checkInComplete',
      checkInCompleteScreen: {
        guestName: 'Alex Chen',
        waiverSignedOn: '18 June 2026',
      },
    },
  },
};

export const DoneReturnsToWelcome: Story = {
  args: {
    viewModel: {
      screen: 'checkInComplete',
      checkInCompleteScreen: {
        guestName: 'Alex Chen',
        waiverSignedOn: '18 June 2026',
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Done' }));
    await expect(
      canvas.getByRole('heading', {
        name: 'Welcome to Richmond Rod and Gun Club',
      }),
    ).toBeVisible();
  },
};
