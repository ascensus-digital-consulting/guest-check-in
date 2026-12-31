import { Empty } from '@internal/empty';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { GuestWaiverSurface } from './GuestWaiverSurface';

const namedLicence = {
  firstName: 'Alex',
  lastName: 'Chen',
};

const meta = {
  title: 'Organisms/GuestWaiverSurface',
  component: GuestWaiverSurface,
  parameters: { layout: 'fullscreen' },
  args: {
    licenceName: namedLicence,
    onAgree: fn(),
  },
} satisfies Meta<typeof GuestWaiverSurface>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NeedsAgreement: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('heading', { name: 'Sign the waiver' }),
    ).toBeVisible();
    await expect(canvas.getByLabelText('First name')).toHaveValue('Alex');
    await expect(canvas.getByLabelText('Last name')).toHaveValue('Chen');
    await expect(canvas.queryByLabelText('Email')).toBeNull();
    await expect(canvas.queryByLabelText('Phone number')).toBeNull();
    await expect(canvas.queryByRole('checkbox')).toBeNull();
    await expect(
      canvas.queryByText(
        'I, Alex Chen, agree to the following terms as a guest of Richmond Rod and Gun Club.',
      ),
    ).toBeNull();
    const firstParagraph = canvas.getByText(
      'I agree to the following terms as a guest of Richmond Rod and Gun Club.',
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
    await expect(canvas.getByRole('button', { name: 'Agree' })).toBeVisible();
  },
};

export const EditsName: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const firstName = canvas.getByLabelText('First name');
    await userEvent.clear(firstName);
    await userEvent.type(firstName, 'Alexandra');
    await expect(firstName).toHaveValue('Alexandra');
  },
};

export const LongName: Story = {
  args: {
    licenceName: {
      firstName: 'Alexandria Catherine',
      lastName: 'Montgomery-Chen',
    },
  },
};

export const Agrees: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Agree' }));
    await expect(args.onAgree).toHaveBeenCalledWith({
      firstName: 'Alex',
      lastName: 'Chen',
    });
  },
};

export const AgreesWithEditedName: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const firstName = canvas.getByLabelText('First name');
    await userEvent.clear(firstName);
    await userEvent.type(firstName, 'Alexandra');
    await userEvent.click(canvas.getByRole('button', { name: 'Agree' }));
    await expect(args.onAgree).toHaveBeenCalledWith({
      firstName: 'Alexandra',
      lastName: 'Chen',
    });
  },
};

export const EmptyName: Story = {
  args: {
    licenceName: {
      firstName: Empty,
      lastName: Empty,
    },
  },
};
