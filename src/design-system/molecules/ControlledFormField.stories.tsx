import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useForm } from 'react-hook-form';
import { Button } from '@/design-system/atoms/content/Button';
import { Input } from '@/design-system/atoms/content/Input';
import { ControlledFormField } from './ControlledFormField';

type DemoValues = {
  email: string;
  company: string;
};

function DemoForm({
  showCompany = false,
  defaultEmail = '',
}: Readonly<{ showCompany?: boolean; defaultEmail?: string }>) {
  const { control, handleSubmit } = useForm<DemoValues>({
    defaultValues: { email: defaultEmail, company: '' },
  });

  return (
    <form
      noValidate
      className="grid w-full max-w-md gap-8"
      onSubmit={handleSubmit(() => undefined)}
    >
      <ControlledFormField
        name="email"
        control={control}
        label="Email"
        description="We never share it."
        rules={{ required: 'Enter an email address, such as name@example.com' }}
      >
        {(controlProps) => <Input type="email" {...controlProps} />}
      </ControlledFormField>
      {showCompany && (
        <ControlledFormField
          name="company"
          control={control}
          label="Company"
          optional
        >
          {(controlProps) => <Input {...controlProps} />}
        </ControlledFormField>
      )}
      <Button type="submit">Continue</Button>
    </form>
  );
}

const meta = {
  title: 'Molecules/ControlledFormField',
  component: DemoForm,
} satisfies Meta<typeof DemoForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Required: Story = {};
export const Optional: Story = { args: { showCompany: true } };
export const Filled: Story = { args: { defaultEmail: 'guest@example.com' } };
