import type {
  ScanHandler,
  ScanStartHandler,
  Scanner,
} from '@/application/ports/scanner';

export const SCAN_IDLE_MS = 1500;

export type HidScanner = Scanner & {
  attach: (node: HTMLTextAreaElement | null) => void;
};

function log(event: string, facts?: Record<string, unknown>) {
  console.info('[kiosk:hid]', event, facts ?? {});
}

function characterFromKeyDown(event: KeyboardEvent) {
  if (
    event.key === 'Enter' ||
    event.code === 'Enter' ||
    event.code === 'NumpadEnter'
  ) {
    return '\n';
  }
  if (event.key.length === 1) {
    return event.key;
  }
  return undefined;
}

export function createHidScanner(idleMs = SCAN_IDLE_MS): HidScanner {
  let node: HTMLTextAreaElement | null = null;
  let armed = false;
  let scanInProgress = false;
  let scanStartedAt = 0;
  let lastCaptureAt = 0;
  let lastPayloadLength = 0;
  let maxGapMs = 0;
  let inputCount = 0;
  let keyCount = 0;
  let keyBuffer = '';
  let idleTimer: ReturnType<typeof setTimeout> | null = null;
  const handlers = new Set<ScanHandler>();
  const startHandlers = new Set<ScanStartHandler>();

  function focusCapture() {
    if (node && document.contains(node)) {
      node.focus();
    }
  }

  function clearIdleTimer() {
    if (idleTimer !== null) {
      clearTimeout(idleTimer);
      idleTimer = null;
    }
  }

  function resetCaptureFacts() {
    scanStartedAt = 0;
    lastCaptureAt = 0;
    lastPayloadLength = 0;
    maxGapMs = 0;
    inputCount = 0;
    keyCount = 0;
    keyBuffer = '';
  }

  function fieldValue() {
    return node?.value ?? '';
  }

  function capturedPayload() {
    const value = fieldValue();
    return keyBuffer.length >= value.length ? keyBuffer : value;
  }

  function notifyScanStart() {
    for (const handler of startHandlers) {
      handler();
    }
  }

  function completeScan() {
    idleTimer = null;
    scanInProgress = false;
    const value = capturedPayload();
    const currentFieldLength = fieldValue().length;
    const currentKeyBufferLength = keyBuffer.length;
    if (value.length === 0) {
      log('scan-complete-empty');
      resetCaptureFacts();
      return;
    }
    if (node) {
      node.value = '';
    }
    log('scan-complete', {
      payloadLength: value.length,
      fieldLength: currentFieldLength,
      keyBufferLength: currentKeyBufferLength,
      hasAnsiHeader: value.includes('ANSI '),
      lineBreakCount: value.split(/[\n\r]/).length - 1,
      durationMs: scanStartedAt === 0 ? undefined : Date.now() - scanStartedAt,
      idleMs,
      maxGapMs,
      inputCount,
      keyCount,
      focused: node !== null && document.activeElement === node,
    });
    resetCaptureFacts();
    for (const handler of handlers) {
      handler(value);
    }
    if (armed) {
      focusCapture();
    }
  }

  function noteCaptureGap() {
    const now = Date.now();
    if (lastCaptureAt !== 0) {
      maxGapMs = Math.max(maxGapMs, now - lastCaptureAt);
    }
    lastCaptureAt = now;
  }

  function sampleCapture() {
    const value = capturedPayload();
    if (value.length === 0) {
      return;
    }
    if (value.length !== lastPayloadLength) {
      noteCaptureGap();
      lastPayloadLength = value.length;
    }
    if (!scanInProgress) {
      scanInProgress = true;
      scanStartedAt = Date.now();
      log('scan-start', {
        payloadLength: value.length,
        focused: node !== null && document.activeElement === node,
      });
      notifyScanStart();
    }
    clearIdleTimer();
    idleTimer = setTimeout(completeScan, idleMs);
  }

  function handleInput() {
    inputCount += 1;
    sampleCapture();
  }

  function handleKeyDown(event: KeyboardEvent) {
    keyCount += 1;
    const character = characterFromKeyDown(event);
    if (character) {
      keyBuffer += character;
    }
    sampleCapture();
  }

  function handleKeyUp() {
    window.setTimeout(() => {
      sampleCapture();
    }, 0);
  }

  function handleBlur() {
    if (!armed) {
      return;
    }
    log('blur-while-armed', {
      scanInProgress,
      payloadLength: capturedPayload().length,
    });
    window.setTimeout(() => {
      if (armed) {
        focusCapture();
      }
    }, 0);
  }

  function detachNode() {
    if (!node) {
      return;
    }
    node.removeEventListener('input', handleInput);
    node.removeEventListener('keydown', handleKeyDown);
    node.removeEventListener('keyup', handleKeyUp);
    node.removeEventListener('blur', handleBlur);
    clearIdleTimer();
    scanInProgress = false;
    resetCaptureFacts();
    node = null;
  }

  return {
    arm() {
      armed = true;
      focusCapture();
      log('armed', {
        attached: node !== null,
        focused: node !== null && document.activeElement === node,
      });
    },
    disarm() {
      armed = false;
      scanInProgress = false;
      resetCaptureFacts();
      clearIdleTimer();
      log('disarmed');
    },
    subscribe(handler) {
      handlers.add(handler);
      return () => {
        handlers.delete(handler);
      };
    },
    subscribeToScanStart(handler) {
      startHandlers.add(handler);
      return () => {
        startHandlers.delete(handler);
      };
    },
    attach(next) {
      detachNode();
      node = next;
      if (!node) {
        log('detached');
        return;
      }
      node.addEventListener('input', handleInput);
      node.addEventListener('keydown', handleKeyDown);
      node.addEventListener('keyup', handleKeyUp);
      node.addEventListener('blur', handleBlur);
      if (armed) {
        focusCapture();
      }
      log('attached', {
        armed,
        focused: document.activeElement === node,
      });
    },
  };
}
