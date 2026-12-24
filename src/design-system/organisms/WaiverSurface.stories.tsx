import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { WaiverSurface, type WaiverSurfaceViewModel } from './WaiverSurface';

const emptyViewModel: WaiverSurfaceViewModel = {
  guestName: 'Alex Chen',
  onAgree: fn(),
};

function fillInput(input: HTMLElement, value: string) {
  const field = input as HTMLInputElement;
  const valueSetter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    'value',
  )?.set;

  field.focus();
  valueSetter?.call(field, value);
  field.dispatchEvent(new Event('input', { bubbles: true }));
  field.dispatchEvent(new Event('change', { bubbles: true }));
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
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    fillInput(canvas.getByLabelText('Email'), 'alex.chen@example.com');
    fillInput(canvas.getByLabelText('Phone number'), '604-555-0148');
    await userEvent.click(
      canvas.getByRole('checkbox', {
        name: 'I have read and agree to the waiver',
      }),
    );
    await expect(canvas.getByLabelText('Email')).toHaveValue(
      'alex.chen@example.com',
    );
    await expect(canvas.getByLabelText('Phone number')).toHaveValue(
      '604-555-0148',
    );
    await expect(
      canvas.getByRole('checkbox', {
        name: 'I have read and agree to the waiver',
      }),
    ).toBeChecked();
  },
};

export const Invalid: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    fillInput(canvas.getByLabelText('Email'), 'alex.chen');
    fillInput(canvas.getByLabelText('Phone number'), '555');
    await userEvent.click(canvas.getByRole('button', { name: 'Agree' }));
    await expect(
      canvas.getByText('Enter an email address, such as name@example.com'),
    ).toBeVisible();
    await expect(
      canvas.getByText('Enter a phone number, such as 604-555-0148'),
    ).toBeVisible();
    await expect(
      canvas.getByText('Agree to the waiver to continue'),
    ).toBeVisible();
    await expect(canvas.getByLabelText('Email')).toHaveValue('alex.chen');
    await expect(canvas.getByLabelText('Phone number')).toHaveValue('555');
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
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    fillInput(canvas.getByLabelText('Email'), 'alex.chen@example.com');
    fillInput(canvas.getByLabelText('Phone number'), '604-555-0148');
    await userEvent.click(
      canvas.getByRole('checkbox', {
        name: 'I have read and agree to the waiver',
      }),
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Agree' }));
    await waitFor(async () => {
      await expect(args.viewModel.onAgree).toHaveBeenCalledWith({
        email: 'alex.chen@example.com',
        phoneNumber: '604-555-0148',
        agreed: true,
      });
    });
  },
};
