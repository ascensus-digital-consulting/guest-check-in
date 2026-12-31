'use client';

import { isMillisecond, type Millisecond } from '@internal/branded-types';
import { checkPrecondition } from '@internal/design-by-contract';
import { Empty } from '@internal/empty';
import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type RefObject,
} from 'react';

const SIMULATED_PROGRESS_CEILING = 90;
const SIMULATED_PROGRESS_TIME_CONSTANT_MS = 1600;

export type HidAdapterProps = {
  onComplete: (payload: string) => void;
  completeAfterIdle: Millisecond;
};

export function HidAdapter({
  onComplete,
  completeAfterIdle,
}: Readonly<HidAdapterProps>) {
  const [capture, setCapture] = useState(Empty);
  const scanning = capture !== Empty;
  const progress = useSimulatedScanProgress(scanning);
  const { captureFieldRef, keepCaptureFieldFocused } =
    useKeepCaptureFieldFocused();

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
    <div className="flex w-full flex-col gap-8">
      {scanning ? <ScanProgressBar value={progress} /> : null}
      <textarea
        aria-label="Scan capture"
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        className="min-h-48 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        onBlur={keepCaptureFieldFocused}
        onChange={(event) => setCapture(event.target.value)}
        ref={captureFieldRef}
        spellCheck={false}
        value={capture}
      />
    </div>
  );
}

function ScanProgressBar({ value }: Readonly<{ value: number }>) {
  const rounded = Math.round(value);

  return (
    <progress
      aria-label="Scan progress"
      className="block h-3 w-full appearance-none overflow-hidden rounded-full bg-muted [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-muted [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-primary"
      max={100}
      value={rounded}
    />
  );
}

function useSimulatedScanProgress(scanning: boolean) {
  const [progress, setProgress] = useState(0);
  const [wasScanning, setWasScanning] = useState(scanning);

  if (scanning !== wasScanning) {
    setWasScanning(scanning);
    if (scanning) {
      setProgress(0);
    }
  }

  useEffect(() => {
    if (!scanning) {
      return;
    }

    const startedAt = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startedAt;
      const next =
        SIMULATED_PROGRESS_CEILING *
        (1 - Math.exp(-elapsed / SIMULATED_PROGRESS_TIME_CONSTANT_MS));
      setProgress(next);
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [scanning]);

  return scanning ? progress : 0;
}

function focusCaptureField(field: HTMLTextAreaElement | null) {
  if (field !== null && document.contains(field)) {
    field.focus();
  }
}

function scheduleCaptureFieldFocus(
  captureFieldRef: RefObject<HTMLTextAreaElement | null>,
) {
  window.setTimeout(() => {
    focusCaptureField(captureFieldRef.current);
  }, 0);
}

function useKeepCaptureFieldFocused() {
  const captureFieldRef = useRef<HTMLTextAreaElement>(null);

  function keepCaptureFieldFocused() {
    scheduleCaptureFieldFocus(captureFieldRef);
  }

  useEffect(() => {
    focusCaptureField(captureFieldRef.current);

    function restoreFocusAfterInteraction(event: FocusEvent) {
      if (event.target !== captureFieldRef.current) {
        focusCaptureField(captureFieldRef.current);
      }
    }

    function restoreFocusWhenWindowReturns() {
      if (document.activeElement !== captureFieldRef.current) {
        focusCaptureField(captureFieldRef.current);
      }
    }

    const intervalId = window.setInterval(restoreFocusWhenWindowReturns, 50);

    document.addEventListener('focusin', restoreFocusAfterInteraction);
    window.addEventListener('focus', restoreFocusWhenWindowReturns);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('focusin', restoreFocusAfterInteraction);
      window.removeEventListener('focus', restoreFocusWhenWindowReturns);
    };
  }, []);

  return { captureFieldRef, keepCaptureFieldFocused };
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
