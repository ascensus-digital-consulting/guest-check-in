import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FormField, type FormFieldProps } from './FormField';
import { Input } from '@/design-system/atoms/content/Input';

// The stories supply the control, so the args omit children.
type FormFieldArgs = Omit<FormFieldProps, 'children'>;

function EmailFormField(args: FormFieldArgs) {
  return (
    <FormField {...args}>{(control) => <Input type="email" {...control} />}</FormField>
  );
}

const meta = {
  title: 'Molecules/FormField',
  component: EmailFormField,
  args: { label: 'Email', description: 'We never share it.' },
} satisfies Meta<FormFieldArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

// Fields are required by default, so the required story needs no extra args.
export const Required: Story = {};
export const Optional: Story = { args: { optional: true } };
export const Invalid: Story = {
  args: { error: 'Enter an email address, such as name@example.com' },
};
export const NoDescription: Story = { args: { description: undefined } };
