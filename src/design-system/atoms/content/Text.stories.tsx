import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Text } from './Text';

const meta = {
  title: 'Atoms/Content/Text',
  component: Text,
  args: { children: 'Waiver previously signed on 18 June 2026.' },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Body: Story = {};
export const Emphasis: Story = {
  args: { variant: 'emphasis', children: 'Alex Chen' },
};
export const LongBody: Story = {
  args: {
    children:
      'A deliberately long line of supporting copy that should wrap cleanly and stay centred.',
  },
};
