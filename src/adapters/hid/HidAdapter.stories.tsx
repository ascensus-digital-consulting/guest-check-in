import { ensuresMillisecond } from '@internal/branded-types';
import { Empty } from '@internal/empty';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import {
  expect,
  fireEvent,
  fn,
  userEvent,
  waitFor,
  within,
} from 'storybook/test';
import { HidAdapter } from './HidAdapter';

const meta = {
  title: 'Adapters/HidAdapter',
  component: HidAdapter,
  args: {
    completeAfterIdle: ensuresMillisecond(500),
    onComplete: fn(),
  },
  decorators: [
    (Story) => (
      <div className="flex w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HidAdapter>;

export default meta;
type Story = StoryObj<typeof meta>;

async function enterCapture(field: HTMLElement, value: string) {
  await fireEvent.change(field, { target: { value } });
}

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Scan capture' });
    await expect(field).toBeVisible();
    await userEvent.click(field);
    await expect(field).toHaveFocus();
  },
};

export const CompletesAfterIdle: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Scan capture' });

    await userEvent.click(field);
    await enterCapture(field, 'LINE1\nLINE2');
    await expect(field).toHaveValue('LINE1\nLINE2');
    await expect(args.onComplete).not.toHaveBeenCalled();

    await waitFor(
      async () => {
        await expect(args.onComplete).toHaveBeenCalledTimes(1);
        await expect(args.onComplete).toHaveBeenCalledWith('LINE1\nLINE2');
      },
      { timeout: 2000 },
    );
    await expect(field).toHaveValue(Empty);
  },
};

export const EmptyDoesNotComplete: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Scan capture' });

    await userEvent.click(field);
    await enterCapture(field, 'A');
    await enterCapture(field, Empty);

    await new Promise((resolve) => {
      window.setTimeout(resolve, 700);
    });

    await expect(args.onComplete).not.toHaveBeenCalled();
    await expect(field).toHaveValue(Empty);
  },
};
