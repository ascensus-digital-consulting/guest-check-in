import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { AppRoot, type AppRootProps, type LicenceName } from './AppRoot';

const JANE: LicenceName = { firstName: 'Jane', lastName: 'Smith' };
const US_PAYLOAD = 'ANSI Jane Smith';

function createScanBus() {
  const handlers = new Set<(payload: string) => void>();

  return {
    props: {
      armScanner: () => {},
      disarmScanner: () => {},
      subscribeToScan: (handler: (payload: string) => void) => {
        handlers.add(handler);
        return () => {
          handlers.delete(handler);
        };
      },
      readLicenceName: (payload: string) =>
        payload.includes('ANSI Jane Smith') ? JANE : undefined,
    } satisfies AppRootProps,
    scan(payload: string) {
      for (const handler of handlers) {
        handler(payload);
      }
    },
  };
}

const idleBus = createScanBus();

const meta = {
  title: 'Organisms/AppRoot',
  component: AppRoot,
  parameters: { layout: 'fullscreen' },
  args: idleBus.props,
} satisfies Meta<typeof AppRoot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('heading', {
        name: 'Welcome to Richmond Rod and Gun Club',
      }),
    ).toBeVisible();
    await expect(
      canvas.queryByRole('heading', { name: 'Sign the waiver' }),
    ).toBeNull();
  },
};

export const ScanShowsWaiver: Story = {
  render: function ScanShowsWaiverRender(args) {
    const bus = createScanBus();
    return (
      <div>
        <button type="button" onClick={() => bus.scan(US_PAYLOAD)}>
          Simulate scan
        </button>
        <AppRoot {...args} {...bus.props} />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole('button', { name: 'Simulate scan' }),
    );
    await waitFor(async () => {
      await expect(
        canvas.getByRole('heading', { name: 'Sign the waiver' }),
      ).toBeVisible();
    });
    await expect(canvas.getByLabelText('First name')).toHaveValue('Jane');
    await expect(canvas.getByLabelText('Last name')).toHaveValue('Smith');
    await expect(
      canvas.getByText(
        'I agree, as a (daily) shooting activity member of the Richmond Rod & Gun Club and by placing my name below, that I have received, read, and understand the range rules governing the use of this range.',
      ),
    ).toBeVisible();
    await expect(
      canvas.queryByText(
        'I, Jane Smith, agree to the following terms as a guest of Richmond Rod and Gun Club.',
      ),
    ).toBeNull();
  },
};

export const UnreadableScanStaysOnWelcome: Story = {
  render: function UnreadableScanRender(args) {
    const bus = createScanBus();
    return (
      <div>
        <button type="button" onClick={() => bus.scan('unreadable')}>
          Simulate unreadable scan
        </button>
        <AppRoot {...args} {...bus.props} />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole('button', { name: 'Simulate unreadable scan' }),
    );
    await waitFor(async () => {
      await expect(
        canvas.getByText(
          'That scan could not be read. Scan a US driving licence again.',
        ),
      ).toBeVisible();
    });
    await expect(
      canvas.getByRole('heading', {
        name: 'Welcome to Richmond Rod and Gun Club',
      }),
    ).toBeVisible();
  },
};

export const AgreeShowsCompleteThenDoneReturnsToWelcome: Story = {
  render: function JourneyRender(args) {
    const bus = createScanBus();
    return (
      <div>
        <button type="button" onClick={() => bus.scan(US_PAYLOAD)}>
          Simulate scan
        </button>
        <AppRoot {...args} {...bus.props} />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole('button', { name: 'Simulate scan' }),
    );
    await waitFor(async () => {
      await expect(canvas.getByRole('button', { name: 'Agree' })).toBeVisible();
    });
    await userEvent.click(canvas.getByRole('button', { name: 'Agree' }));
    await expect(
      canvas.getByRole('heading', { name: 'Guest is now checked in' }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Done' }));
    await expect(
      canvas.getByRole('heading', {
        name: 'Welcome to Richmond Rod and Gun Club',
      }),
    ).toBeVisible();
  },
};
