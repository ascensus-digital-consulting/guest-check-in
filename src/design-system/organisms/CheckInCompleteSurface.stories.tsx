import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { CheckInCompleteSurface } from './CheckInCompleteSurface';

const meta = {
  title: 'Organisms/CheckInCompleteSurface',
  component: CheckInCompleteSurface,
  parameters: { layout: 'fullscreen' },
  args: {
    viewModel: {
      guestName: 'Alex Chen',
      waiverSignedOn: '18 June 2026',
      onDone: fn(),
    },
  },
} satisfies Meta<typeof CheckInCompleteSurface>;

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
