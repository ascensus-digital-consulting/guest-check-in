import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { WaiverSurface, type WaiverSurfaceViewModel } from './WaiverSurface';

const emptyViewModel: WaiverSurfaceViewModel = {
  guestName: 'Alex Chen',
  onAgree: fn(),
};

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

export const NeedsAgreement: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('heading', { name: 'Sign the waiver' }),
    ).toBeVisible();
    await expect(canvas.queryByLabelText('Email')).toBeNull();
    await expect(canvas.queryByLabelText('Phone number')).toBeNull();
    await expect(canvas.queryByRole('checkbox')).toBeNull();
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
        'I agree, as a (daily) shooting activity member of the Richmond Rod & Gun Club and by placing my name below, that I have received, read, and understand the range rules governing the use of this range.',
      ),
    ).toBeVisible();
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

export const Agrees: Story = {
  args: {
    viewModel: {
      ...emptyViewModel,
      onAgree: fn(),
    },
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Agree' }));
    await expect(args.viewModel.onAgree).toHaveBeenCalled();
  },
};
