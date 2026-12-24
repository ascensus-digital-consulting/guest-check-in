import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { WelcomeSurface } from './WelcomeSurface';

const meta = {
  title: 'Organisms/WelcomeSurface',
  component: WelcomeSurface,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof WelcomeSurface>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {};
