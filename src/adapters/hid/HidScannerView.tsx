'use client';

import * as React from 'react';
import type { HidScanner } from './createHidScanner';

export type HidScannerViewProps = {
  scanner: HidScanner;
};

export function HidScannerView({ scanner }: Readonly<HidScannerViewProps>) {
  const attachCapture = React.useCallback(
    (node: HTMLTextAreaElement | null) => {
      scanner.attach(node);
    },
    [scanner],
  );

  return (
    <textarea
      aria-label="Scanner input"
      autoCapitalize="off"
      autoComplete="off"
      autoCorrect="off"
      className="pointer-events-none fixed top-0 left-0 h-px min-h-px w-px resize-none overflow-hidden border-0 p-0 opacity-0 shadow-none ring-0"
      inputMode="none"
      ref={attachCapture}
      spellCheck={false}
      tabIndex={-1}
    />
  );
}
