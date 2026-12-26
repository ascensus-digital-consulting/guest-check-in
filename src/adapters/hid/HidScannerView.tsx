'use client';

import * as React from 'react';
import type { HidScanner } from './createHidScanner';

export type HidScannerViewProps = {
  scanner: HidScanner;
};

export function HidScannerView({ scanner }: Readonly<HidScannerViewProps>) {
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  React.useEffect(() => {
    scanner.attach(textareaRef.current);
    return () => {
      scanner.attach(null);
    };
  }, [scanner]);

  return (
    <textarea
      aria-label="Scanner input"
      autoCapitalize="off"
      autoComplete="off"
      autoCorrect="off"
      className="absolute top-0 left-0 h-px min-h-px w-px resize-none overflow-hidden border-0 bg-transparent p-0 text-[16px] text-transparent caret-transparent shadow-none ring-0 outline-none"
      inputMode="none"
      ref={textareaRef}
      spellCheck={false}
    />
  );
}
