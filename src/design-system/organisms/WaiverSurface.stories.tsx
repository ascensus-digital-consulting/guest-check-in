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
