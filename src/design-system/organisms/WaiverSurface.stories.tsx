import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { WaiverSurface, type WaiverSurfaceViewModel } from './WaiverSurface';

const emptyViewModel: WaiverSurfaceViewModel = {
  guestName: 'Alex Chen',
  emailField: {
    value: '',
    onChange: fn(),
  },
  phoneNumberField: {
    value: '',
    onChange: fn(),
  },
  agreement: {
    checked: false,
    onChange: fn(),
  },
  onAgree: fn(),
};

function InteractiveWaiverSurface({
  guestName,
  onAgree,
}: Readonly<{
  guestName: string;
  onAgree: () => void;
}>) {
  const [email, setEmail] = React.useState('');
  const [phoneNumber, setPhoneNumber] = React.useState('');
  const [agreed, setAgreed] = React.useState(false);

  return (
    <WaiverSurface
      viewModel={{
        guestName,
        emailField: { value: email, onChange: setEmail },
        phoneNumberField: { value: phoneNumber, onChange: setPhoneNumber },
        agreement: { checked: agreed, onChange: setAgreed },
        onAgree,
      }}
    />
  );
}

const meta = {
  title: 'Organisms/WaiverSurface',
  component: WaiverSurface,
  parameters: { layout: 'fullscreen' },
  args: {
    viewModel: emptyViewModel,
  },
} satisfies Meta<typeof WaiverSurface>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NeedsSignature: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('heading', { name: 'Sign the waiver' }),
    ).toBeVisible();
    await expect(canvas.getByLabelText('Email')).toBeVisible();
    await expect(canvas.getByLabelText('Phone number')).toBeVisible();
    const firstParagraph = canvas.getByText(
      'I, Alex Chen, agree to the following terms as a guest of Richmond Rod and Gun Club.',
    );
    const secondParagraph = canvas.getByText(
      'I understand that participating in shooting sports and being present on club ranges involves inherent risks, including serious bodily injury and death. I voluntarily assume those risks.',
    );
    const lastParagraph = canvas.getByText(
      'I have read this waiver, I understand it, and I agree to its terms.',
    );
    await expect(firstParagraph).toBeVisible();
    await expect(secondParagraph).toBeVisible();
    await expect(
      secondParagraph.getBoundingClientRect().top -
        firstParagraph.getBoundingClientRect().bottom,
    ).toBeGreaterThan(16);
    const paragraphBeforeLast = lastParagraph.previousElementSibling;
    await expect(paragraphBeforeLast).not.toBeNull();
    await expect(
      lastParagraph.getBoundingClientRect().top -
        paragraphBeforeLast!.getBoundingClientRect().bottom,
    ).toBeGreaterThan(16);
    await expect(
      canvas.getByRole('checkbox', {
        name: 'I have read and agree to the waiver',
      }),
    ).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Agree' })).toBeVisible();
  },
};

export const NamedGuest: Story = {
  args: {
    viewModel: {
      ...emptyViewModel,
      guestName: 'Christopher Marsh',
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByText(
        'I, Christopher Marsh, agree to the following terms as a guest of Richmond Rod and Gun Club.',
      ),
    ).toBeVisible();
  },
};

export const Filled: Story = {
  args: {
    viewModel: {
      ...emptyViewModel,
      emailField: {
        value: 'alex.chen@example.com',
        onChange: fn(),
      },
      phoneNumberField: {
        value: '604-555-0148',
        onChange: fn(),
      },
      agreement: {
        checked: true,
        onChange: fn(),
      },
    },
  },
};

export const Invalid: Story = {
  args: {
    viewModel: {
      ...emptyViewModel,
      emailField: {
        value: 'alex.chen',
        error: 'Enter an email address, such as name@example.com',
        onChange: fn(),
      },
      phoneNumberField: {
        value: '555',
        error: 'Enter a phone number, such as 604-555-0148',
        onChange: fn(),
      },
      agreement: {
        checked: false,
        error: 'Agree to the waiver to continue',
        onChange: fn(),
      },
    },
  },
};

export const LongName: Story = {
  args: {
    viewModel: {
      ...emptyViewModel,
      guestName: 'Alexandria Catherine Montgomery-Chen',
    },
  },
};

export const CompletesForm: Story = {
  args: {
    viewModel: {
      ...emptyViewModel,
      onAgree: fn(),
    },
  },
  render: (args) => (
    <InteractiveWaiverSurface
      guestName={args.viewModel.guestName}
      onAgree={args.viewModel.onAgree}
    />
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.type(
      canvas.getByLabelText('Email'),
      'alex.chen@example.com',
    );
    await userEvent.type(canvas.getByLabelText('Phone number'), '604-555-0148');
    await userEvent.click(
      canvas.getByRole('checkbox', {
        name: 'I have read and agree to the waiver',
      }),
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Agree' }));
    await expect(args.viewModel.onAgree).toHaveBeenCalled();
  },
};
