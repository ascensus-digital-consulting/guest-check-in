import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import {
  CheckInJourney,
  type CheckInJourneyProps,
  type LicenceName,
} from './CheckInJourney';

const JANE: LicenceName = { firstName: 'Jane', lastName: 'Smith' };
const US_PAYLOAD = 'ANSI Jane Smith';

function createScanBus() {
  const handlers = new Set<(payload: string) => void>();
  const startHandlers = new Set<() => void>();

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
      subscribeToScanStart: (handler: () => void) => {
        startHandlers.add(handler);
        return () => {
          startHandlers.delete(handler);
        };
      },
      readLicenceName: (payload: string) =>
        payload.includes('ANSI Jane Smith') ? JANE : undefined,
    } satisfies CheckInJourneyProps,
    start() {
      for (const handler of startHandlers) {
        handler();
      }
    },
    scan(payload: string) {
      for (const handler of handlers) {
        handler(payload);
      }
    },
  };
}

const idleBus = createScanBus();

const meta = {
  title: 'Organisms/CheckInJourney',
  component: CheckInJourney,
  parameters: { layout: 'fullscreen' },
  args: idleBus.props,
} satisfies Meta<typeof CheckInJourney>;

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
      canvas.queryByRole('heading', { name: 'Reading your licence' }),
    ).toBeNull();
  },
};

export const ReadingDoesNotRearmScanner: Story = {
  render: function ReadingDoesNotRearmScannerRender(args) {
    const bus = createScanBus();
    return (
      <div>
        <button type="button" onClick={() => bus.start()}>
          Simulate scan start
        </button>
        <CheckInJourney {...bus.props} armScanner={args.armScanner} />
      </div>
    );
  },
  args: {
    armScanner: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole('button', { name: 'Arm the scanner' }),
    );
    await expect(args.armScanner).toHaveBeenCalledTimes(1);
    await userEvent.click(
      canvas.getByRole('button', { name: 'Simulate scan start' }),
    );
    await waitFor(async () => {
      await expect(
        canvas.getByRole('heading', { name: 'Reading your licence' }),
      ).toBeVisible();
    });
    await expect(args.armScanner).toHaveBeenCalledTimes(1);
  },
};

export const ScanStartShowsReading: Story = {
  render: function ScanStartShowsReadingRender(args) {
    const bus = createScanBus();
    return (
      <div>
        <button type="button" onClick={() => bus.start()}>
          Simulate scan start
        </button>
        <CheckInJourney {...args} {...bus.props} />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole('button', { name: 'Simulate scan start' }),
    );
    await waitFor(async () => {
      await expect(
        canvas.getByRole('heading', { name: 'Reading your licence' }),
      ).toBeVisible();
    });
    await expect(
      canvas.queryByRole('heading', {
        name: 'Welcome to Richmond Rod and Gun Club',
      }),
    ).toBeNull();
  },
};

export const ScanShowsWaiver: Story = {
  render: function ScanShowsWaiverRender(args) {
    const bus = createScanBus();
    return (
      <div>
        <button
          type="button"
          onClick={() => {
            bus.start();
            bus.scan(US_PAYLOAD);
          }}
        >
          Simulate scan
        </button>
        <CheckInJourney {...args} {...bus.props} />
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
    await expect(
      canvas.getByText(
        'I, Jane Smith, agree to the following terms as a guest of Richmond Rod and Gun Club.',
      ),
    ).toBeVisible();
  },
};

function AppScanControls({
  bus,
}: Readonly<{
  bus: ReturnType<typeof createScanBus>;
}>) {
  return (
    <>
      <button type="button" onClick={() => bus.start()}>
        Simulate scan start
      </button>
      <button type="button" onClick={() => bus.scan(US_PAYLOAD)}>
        Simulate scan complete
      </button>
    </>
  );
}

export const ReadingThenWaiver: Story = {
  render: function ReadingThenWaiverRender(args) {
    const bus = createScanBus();
    return (
      <div>
        <AppScanControls bus={bus} />
        <CheckInJourney {...args} {...bus.props} />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole('button', { name: 'Simulate scan start' }),
    );
    await waitFor(async () => {
      await expect(
        canvas.getByRole('heading', { name: 'Reading your licence' }),
      ).toBeVisible();
    });
    await userEvent.click(
      canvas.getByRole('button', { name: 'Simulate scan complete' }),
    );
    await waitFor(async () => {
      await expect(
        canvas.getByRole('heading', { name: 'Sign the waiver' }),
      ).toBeVisible();
    });
  },
};

export const UnreadableScanStaysOnWelcome: Story = {
  render: function UnreadableScanRender(args) {
    const bus = createScanBus();
    return (
      <div>
        <button
          type="button"
          onClick={() => {
            bus.start();
            bus.scan('unreadable');
          }}
        >
          Simulate unreadable scan
        </button>
        <CheckInJourney {...args} {...bus.props} />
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
        <button
          type="button"
          onClick={() => {
            bus.start();
            bus.scan(US_PAYLOAD);
          }}
        >
          Simulate scan
        </button>
        <CheckInJourney {...args} {...bus.props} />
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
      canvas.getByRole('heading', { name: 'Jane Smith is now checked in' }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Done' }));
    await expect(
      canvas.getByRole('heading', {
        name: 'Welcome to Richmond Rod and Gun Club',
      }),
    ).toBeVisible();
  },
};

export const AgreeRecordsWaiver: Story = {
  render: function AgreeRecordsWaiverRender(args) {
    const bus = createScanBus();
    return (
      <div>
        <button
          type="button"
          onClick={() => {
            bus.start();
            bus.scan(US_PAYLOAD);
          }}
        >
          Simulate scan
        </button>
        <CheckInJourney {...args} {...bus.props} />
      </div>
    );
  },
  args: {
    recordWaiverAgreement: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole('button', { name: 'Simulate scan' }),
    );
    await waitFor(async () => {
      await expect(canvas.getByRole('button', { name: 'Agree' })).toBeVisible();
    });
    await userEvent.click(canvas.getByRole('button', { name: 'Agree' }));
    await expect(args.recordWaiverAgreement).toHaveBeenCalledWith('Jane Smith');
  },
};
