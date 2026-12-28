import { Empty } from '@internal/empty';
import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useForm } from 'react-hook-form';
import { Input } from '@/design-system/atoms/content/Input';
import { ControlledFormField } from './ControlledFormField';

type DemoValues = {
  email: string;
};

type EmailControlledFormFieldProps = {
  label: string;
  description?: string;
  optional?: boolean;
  defaultEmail?: string;
  invalid?: boolean;
};

function EmailControlledFormField({
  label,
  description,
  optional = false,
  defaultEmail = Empty,
  invalid = false,
}: Readonly<EmailControlledFormFieldProps>) {
  const { control, trigger } = useForm<DemoValues>({
    defaultValues: { email: defaultEmail },
  });

  React.useEffect(() => {
    if (invalid) {
      void trigger('email');
    }
  }, [invalid, trigger]);

  return (
    <ControlledFormField
      description={description}
      label={label}
      optional={optional}
      control={control}
      name="email"
      rules={
        optional
          ? undefined
          : { required: 'Enter an email address, such as name@example.com' }
      }
    >
      {(field) => <Input type="email" {...field} />}
    </ControlledFormField>
  );
}

const meta = {
  title: 'Molecules/ControlledFormField',
  component: EmailControlledFormField,
  args: { description: 'We never share it.', label: 'Email' },
  argTypes: {
    defaultEmail: { control: false, table: { disable: true } },
    invalid: { control: false, table: { disable: true } },
  },
  parameters: {
    controls: { include: ['description', 'label', 'optional'] },
  },
} satisfies Meta<typeof EmailControlledFormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Required: Story = {};
export const Optional: Story = { args: { optional: true } };
export const Invalid: Story = { args: { invalid: true } };
export const NoDescription: Story = { args: { description: undefined } };
export const Filled: Story = {
  args: { defaultEmail: 'guest@example.com' },
};
