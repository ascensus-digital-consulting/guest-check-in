import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import * as React from 'react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { createHidScanner, type HidScanner } from './createHidScanner';
import { HidScannerView } from './HidScannerView';

const SINGLE_LINE_SCAN = 'ABC123';
const MULTI_LINE_SCAN = 'LINE1{Enter}LINE2{Enter}LINE3';
const MULTI_LINE_PAYLOAD = 'LINE1\nLINE2\nLINE3';
const SCAN_WAIT = { timeout: 4000 };

type HarnessProps = {
  onScan: (payload: string) => void;
  onScanStart: () => void;
};

function HidScannerHarness({ onScan, onScanStart }: Readonly<HarnessProps>) {
  const [scanner] = React.useState<HidScanner>(() => createHidScanner());

  React.useEffect(() => scanner.subscribe(onScan), [onScan, scanner]);
  React.useEffect(
    () => scanner.subscribeToScanStart(onScanStart),
    [onScanStart, scanner],
  );

  return (
    <div className="relative min-h-40">
      <button type="button" onClick={() => scanner.arm()}>
        Arm scanner
      </button>
      <button type="button" onClick={() => scanner.disarm()}>
        Disarm scanner
      </button>
      <HidScannerView scanner={scanner} />
    </div>
  );
}

function getCaptureField(canvasElement: HTMLElement) {
  return within(canvasElement).getByRole('textbox', { name: 'Scanner input' });
}

async function armScanner(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  await userEvent.click(canvas.getByRole('button', { name: 'Arm scanner' }));
  await waitFor(async () => {
    await expect(getCaptureField(canvasElement)).toHaveFocus();
  });
}

const meta = {
  title: 'Adapters/HidScanner',
  component: HidScannerHarness,
  args: {
    onScan: fn(),
    onScanStart: fn(),
  },
} satisfies Meta<typeof HidScannerHarness>;

export default meta;
type Story = StoryObj<typeof meta>;

export const UnarmedDoesNotTakeFocus: Story = {
  play: async ({ canvasElement }) => {
    const field = getCaptureField(canvasElement);
    await expect(field).toBeInTheDocument();
    await expect(field).not.toHaveFocus();
    await expect(field).toHaveValue('');
  },
};

export const HiddenAndFocusedAfterArm: Story = {
  play: async ({ canvasElement }) => {
    await armScanner(canvasElement);
    const field = getCaptureField(canvasElement);
    await expect(field).toHaveFocus();
    await expect(field).toHaveValue('');
  },
};

export const ReportsScanStartOnFirstInput: Story = {
  play: async ({ canvasElement, args }) => {
    await armScanner(canvasElement);
    await userEvent.keyboard('A');
    await expect(args.onScanStart).toHaveBeenCalledTimes(1);
    await expect(args.onScan).not.toHaveBeenCalled();
    await userEvent.keyboard('BC123');
    await expect(args.onScanStart).toHaveBeenCalledTimes(1);
    await waitFor(async () => {
      await expect(args.onScan).toHaveBeenCalledWith(SINGLE_LINE_SCAN);
    }, SCAN_WAIT);
  },
};

export const CompletesSingleLineScan: Story = {
  play: async ({ canvasElement, args }) => {
    await armScanner(canvasElement);
    await userEvent.keyboard(SINGLE_LINE_SCAN);
    await waitFor(async () => {
      await expect(args.onScan).toHaveBeenCalledWith(SINGLE_LINE_SCAN);
    }, SCAN_WAIT);
  },
};

export const CompletesMultiLineScan: Story = {
  play: async ({ canvasElement, args }) => {
    await armScanner(canvasElement);
    await userEvent.keyboard(MULTI_LINE_SCAN);
    await waitFor(async () => {
      await expect(args.onScan).toHaveBeenCalledWith(MULTI_LINE_PAYLOAD);
    }, SCAN_WAIT);
  },
};

export const WaitsForIdlePause: Story = {
  play: async ({ canvasElement, args }) => {
    await armScanner(canvasElement);
    await userEvent.keyboard(SINGLE_LINE_SCAN);
    await expect(args.onScan).not.toHaveBeenCalled();
    await waitFor(async () => {
      await expect(args.onScan).toHaveBeenCalledWith(SINGLE_LINE_SCAN);
    }, SCAN_WAIT);
  },
};

export const IgnoresEmptyBuffer: Story = {
  play: async ({ canvasElement, args }) => {
    await armScanner(canvasElement);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 150);
    });
    await expect(args.onScan).not.toHaveBeenCalled();
  },
};

export const WaitsThroughLinePauses: Story = {
  play: async ({ canvasElement, args }) => {
    await armScanner(canvasElement);
    await userEvent.keyboard('LINE1{Enter}');
    await new Promise((resolve) => {
      window.setTimeout(resolve, 150);
    });
    await expect(args.onScan).not.toHaveBeenCalled();
    await userEvent.keyboard('LINE2');
    await waitFor(async () => {
      await expect(args.onScan).toHaveBeenCalledWith('LINE1\nLINE2');
    }, SCAN_WAIT);
  },
};

export const WaitsThroughBluetoothPause: Story = {
  play: async ({ canvasElement, args }) => {
    await armScanner(canvasElement);
    await userEvent.keyboard('LINE1{Enter}');
    await new Promise((resolve) => {
      window.setTimeout(resolve, 700);
    });
    await expect(args.onScan).not.toHaveBeenCalled();
    await userEvent.keyboard('LINE2');
    await waitFor(async () => {
      await expect(args.onScan).toHaveBeenCalledWith('LINE1\nLINE2');
    }, SCAN_WAIT);
  },
};

export const ResetsAfterScan: Story = {
  play: async ({ canvasElement, args }) => {
    const field = getCaptureField(canvasElement);
    await armScanner(canvasElement);
    await userEvent.keyboard(SINGLE_LINE_SCAN);
    await waitFor(async () => {
      await expect(args.onScan).toHaveBeenCalledWith(SINGLE_LINE_SCAN);
    }, SCAN_WAIT);
    await expect(field).toHaveValue('');
    await expect(field).toHaveFocus();
  },
};

export const RestoresFocusAfterBlur: Story = {
  play: async ({ canvasElement }) => {
    const field = getCaptureField(canvasElement);
    await armScanner(canvasElement);
    field.blur();
    field.dispatchEvent(new FocusEvent('blur'));
    await waitFor(async () => {
      await expect(field).toHaveFocus();
    });
  },
};

export const DisarmReleasesFocus: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = getCaptureField(canvasElement);
    await armScanner(canvasElement);
    await userEvent.click(
      canvas.getByRole('button', { name: 'Disarm scanner' }),
    );
    field.blur();
    field.dispatchEvent(new FocusEvent('blur'));
    await new Promise((resolve) => {
      window.setTimeout(resolve, 50);
    });
    await expect(field).not.toHaveFocus();
  },
};

export const CompletesFromKeystrokesWhenFieldDropsCharacters: Story = {
  play: async ({ canvasElement, args }) => {
    const field = getCaptureField(canvasElement);
    await armScanner(canvasElement);
    for (const key of SINGLE_LINE_SCAN) {
      field.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key }));
    }
    await expect(field).toHaveValue('');
    await waitFor(async () => {
      await expect(args.onScan).toHaveBeenCalledWith(SINGLE_LINE_SCAN);
    }, SCAN_WAIT);
  },
};

export const CompletesFromBeforeInputWhenFieldDropsCharacters: Story = {
  play: async ({ canvasElement, args }) => {
    const field = getCaptureField(canvasElement);
    await armScanner(canvasElement);
    for (const key of SINGLE_LINE_SCAN) {
      field.dispatchEvent(
        new InputEvent('beforeinput', {
          bubbles: true,
          cancelable: true,
          data: key,
          inputType: 'insertText',
        }),
      );
    }
    await expect(field).toHaveValue('');
    await waitFor(async () => {
      await expect(args.onScan).toHaveBeenCalledWith(SINGLE_LINE_SCAN);
    }, SCAN_WAIT);
  },
};

export const CompletesFromKeyPressWhenFieldDropsCharacters: Story = {
  play: async ({ canvasElement, args }) => {
    const field = getCaptureField(canvasElement);
    await armScanner(canvasElement);
    for (const key of SINGLE_LINE_SCAN) {
      field.dispatchEvent(
        new KeyboardEvent('keypress', { bubbles: true, key }),
      );
    }
    await expect(field).toHaveValue('');
    await waitFor(async () => {
      await expect(args.onScan).toHaveBeenCalledWith(SINGLE_LINE_SCAN);
    }, SCAN_WAIT);
  },
};

export const CompletesFromUsHidCodesWhenKeyIsUnidentified: Story = {
  play: async ({ canvasElement, args }) => {
    const field = getCaptureField(canvasElement);
    await armScanner(canvasElement);
    const codes = [
      ['KeyA', true],
      ['KeyB', true],
      ['KeyC', true],
      ['Digit1', false],
      ['Digit2', false],
      ['Digit3', false],
    ] as const;
    for (const [code, shiftKey] of codes) {
      field.dispatchEvent(
        new KeyboardEvent('keydown', {
          bubbles: true,
          code,
          key: 'Unidentified',
          shiftKey,
        }),
      );
    }
    await expect(field).toHaveValue('');
    await waitFor(async () => {
      await expect(args.onScan).toHaveBeenCalledWith(SINGLE_LINE_SCAN);
    }, SCAN_WAIT);
  },
};

export const PrefersBeforeInputWhenKeystrokesHaveTheSameLength: Story = {
  play: async ({ canvasElement, args }) => {
    const field = getCaptureField(canvasElement);
    await armScanner(canvasElement);
    for (const key of SINGLE_LINE_SCAN) {
      field.dispatchEvent(
        new KeyboardEvent('keydown', { bubbles: true, key: 'Z' }),
      );
      field.dispatchEvent(
        new InputEvent('beforeinput', {
          bubbles: true,
          cancelable: true,
          data: key,
          inputType: 'insertText',
        }),
      );
    }
    await expect(field).toHaveValue('');
    await waitFor(async () => {
      await expect(args.onScan).toHaveBeenCalledWith(SINGLE_LINE_SCAN);
    }, SCAN_WAIT);
  },
};

export const CapturedValueIsNotVisible: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const field = getCaptureField(canvasElement);
    await armScanner(canvasElement);
    await userEvent.keyboard(SINGLE_LINE_SCAN);
    await expect(field).toHaveValue(SINGLE_LINE_SCAN);
    await waitFor(async () => {
      await expect(args.onScan).toHaveBeenCalledWith(SINGLE_LINE_SCAN);
    }, SCAN_WAIT);
    await expect(field).toHaveValue('');
    const visibleCopy = canvas.queryByText(SINGLE_LINE_SCAN);
    if (visibleCopy) {
      await expect(visibleCopy).not.toBeVisible();
    }
  },
};
