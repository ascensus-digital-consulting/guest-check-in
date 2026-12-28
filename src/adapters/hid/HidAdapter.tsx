'use client';

import { isMillisecond, type Millisecond } from '@internal/branded-types';
import { checkPrecondition } from '@internal/design-by-contract';
import { Empty } from '@internal/empty';
import { useEffect, useEffectEvent, useState } from 'react';

export type HidAdapterProps = {
  onComplete: (payload: string) => void;
  completeAfterIdle: Millisecond;
};

export function HidAdapter({
  onComplete,
  completeAfterIdle,
}: Readonly<HidAdapterProps>) {
  const [capture, setCapture] = useState(Empty);

  useCompleteCaptureAfterIdle({
    capture,
    completeAfterIdle,
    onComplete: (payload) => {
      onComplete(payload);
      setCapture(Empty);
    },
  });

  checkPrecondition(
    completeAfterIdle,
    isMillisecond,
    'completeAfterIdle must already be a Millisecond',
  );

  return (
    <textarea
      aria-label="Scan capture"
      autoCapitalize="off"
      autoComplete="off"
      autoCorrect="off"
      className="min-h-48 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      onChange={(event) => setCapture(event.target.value)}
      spellCheck={false}
      value={capture}
    />
  );
}

function useCompleteCaptureAfterIdle({
  capture,
  completeAfterIdle,
  onComplete,
}: {
  capture: string;
  completeAfterIdle: Millisecond;
  onComplete: (payload: string) => void;
}) {
  // Create a stable reference to the latest version of the onComplete callback
  const complete = useEffectEvent(onComplete);

  // Start a timer that calls the stable reference to the onComplete callback after the idle period
  useEffect(() => {
    if (capture === Empty) {
      return;
    }

    const timeoutId = setTimeout(() => {
      complete(capture);
    }, completeAfterIdle);

    return () => {
      clearTimeout(timeoutId);
    };
    // Run this effect whenever the capture or completeAfterIdle changes. Examples: the user types, the idle period changes.
  }, [capture, completeAfterIdle]);
}
