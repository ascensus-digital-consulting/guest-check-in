import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { HomePage } from './HomePage';

const meta = {
  title: 'Pages/Home',
  component: HomePage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof HomePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {};
