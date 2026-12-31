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
      'I agree, as a (daily) shooting activity member of the Richmond Rod & Gun Club and by placing my name below, that I have received, read, and understand the range rules governing the use of this range.',
    );
    const secondParagraph = canvas.getByText(
      'I understand that firing range facilities, firearms, and ammunition are inherently dangerous and can produce serious bodily injury or death. By using these facilities, I am knowingly exposing myself to all known and unknown risks and accept full responsibility for any injury or damage I may suffer or incur. I waive any and all rights I might have or my representatives might have to sue Richmond Rod & Gun Club or its representatives and I agree to indemnify and hold Richmond Rod & Gun Club harmless from any and all such claims including intentional torts, general negligence, premises liability cases and injuries from firearms.',
    );
    const lastParagraph = canvas.getByText(
      'I understand that firing range facilities, firearms, and ammunition are inherently dangerous and can produce serious bodily injury or death. By using these facilities, I am knowingly exposing myself to all known and unknown risks and accept full responsibility for any injury or damage I may suffer or incur. I waive any and all rights I might have or my representatives might have to sue Richmond Rod & Gun Club or its representatives and I agree to indemnify and hold Richmond Rod & Gun Club harmless from any and all such claims including intentional torts, general negligence, premises liability cases and injuries from firearms.',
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
