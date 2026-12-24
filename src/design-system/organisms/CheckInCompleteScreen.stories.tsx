import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { CheckInCompleteScreen } from './CheckInCompleteScreen';

const meta = {
  title: 'Organisms/CheckInCompleteScreen',
  component: CheckInCompleteScreen,
  parameters: { layout: 'fullscreen' },
  args: {
    viewModel: {
      guestName: 'Alex Chen',
      waiverSignedOn: '18 June 2026',
      onDone: fn(),
    },
  },
} satisfies Meta<typeof CheckInCompleteScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ValidWaiver: Story = {};

export const LongName: Story = {
  args: {
    viewModel: {
      guestName: 'Alexandria Catherine Montgomery-Chen',
      waiverSignedOn: '18 June 2026',
      onDone: fn(),
    },
  },
};
