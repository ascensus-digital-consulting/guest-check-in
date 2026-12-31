import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Input } from './Input';

const meta = {
  title: 'Atoms/Content/Input',
  component: Input,
  args: { placeholder: 'Enter text' },
  decorators: [
    (Story) => (
      <div className="flex">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const Invalid: Story = {
  args: { 'aria-invalid': true, defaultValue: 'not valid' },
};
export const LongValue: Story = {
  args: {
    defaultValue:
      'A deliberately long value that should not break the layout '.repeat(3),
  },
};
export const Descenders: Story = {
  args: { defaultValue: 'Young Mary' },
};
