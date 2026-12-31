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
    completeAfterIdle: ensuresMillisecond(100),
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

function scanProgressValue(bar: HTMLElement) {
  return (bar as HTMLProgressElement).value;
}

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Scan capture' });
    await expect(field).toBeVisible();
    await expect(
      canvas.queryByRole('progressbar', { name: 'Scan progress' }),
    ).toBeNull();
    await waitFor(async () => {
      await expect(field).toHaveFocus();
    });
  },
};

export const RestoresFocus: Story = {
  render: (args) => (
    <div className="flex w-full flex-col gap-8">
      <button type="button">Move focus away</button>
      <HidAdapter {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Scan capture' });

    await waitFor(async () => {
      await expect(field).toHaveFocus();
    });

    await userEvent.click(
      canvas.getByRole('button', { name: 'Move focus away' }),
    );

    await waitFor(async () => {
      await expect(field).toHaveFocus();
    });
  },
};

export const ShowsSimulatedProgress: Story = {
  args: {
    completeAfterIdle: ensuresMillisecond(4000),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Scan capture' });

    await userEvent.click(field);
    await enterCapture(field, 'LINE1');

    const bar = canvas.getByRole('progressbar', { name: 'Scan progress' });
    await expect(bar).toBeVisible();
    const startedAt = scanProgressValue(bar);

    await waitFor(async () => {
      const now = scanProgressValue(bar);
      await expect(now).toBeGreaterThan(startedAt);
      await expect(now).toBeLessThan(100);
    });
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
    await expect(
      canvas.queryByRole('progressbar', { name: 'Scan progress' }),
    ).toBeNull();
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
