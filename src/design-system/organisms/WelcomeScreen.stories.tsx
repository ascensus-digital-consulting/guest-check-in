import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { WelcomeScreen } from './WelcomeScreen';

const meta = {
  title: 'Organisms/WelcomeScreen',
  component: WelcomeScreen,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof WelcomeScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {};
