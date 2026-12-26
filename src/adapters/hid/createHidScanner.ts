import type {
  ScanHandler,
  ScanStartHandler,
  Scanner,
} from '@/application/ports/scanner';

export const SCAN_IDLE_MS = 500;

export type HidScanner = Scanner & {
  attach: (node: HTMLTextAreaElement | null) => void;
};

function log(event: string, facts?: Record<string, unknown>) {
  console.info('[kiosk:hid]', event, facts ?? {});
}

export function createHidScanner(idleMs = SCAN_IDLE_MS): HidScanner {
  let node: HTMLTextAreaElement | null = null;
  let armed = false;
  let scanInProgress = false;
  let scanStartedAt = 0;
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

  function notifyScanStart() {
    for (const handler of startHandlers) {
      handler();
    }
  }

  function completeScan() {
    idleTimer = null;
    scanInProgress = false;
    const value = node?.value ?? '';
    if (value.length === 0) {
      log('scan-complete-empty');
      return;
    }
    if (node) {
      node.value = '';
    }
    log('scan-complete', {
      payloadLength: value.length,
      hasAnsiHeader: value.includes('ANSI '),
      lineBreakCount: value.split(/[\n\r]/).length - 1,
      durationMs: scanStartedAt === 0 ? undefined : Date.now() - scanStartedAt,
      idleMs,
      focused: node !== null && document.activeElement === node,
    });
    scanStartedAt = 0;
    for (const handler of handlers) {
      handler(value);
    }
    if (armed) {
      focusCapture();
    }
  }

  function handleInput() {
    const value = node?.value ?? '';
    if (value.length === 0) {
      return;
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

  function handleBlur() {
    if (!armed) {
      return;
    }
    log('blur-while-armed', {
      scanInProgress,
      payloadLength: node?.value.length ?? 0,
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
    node.removeEventListener('blur', handleBlur);
    clearIdleTimer();
    scanInProgress = false;
    scanStartedAt = 0;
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
      scanStartedAt = 0;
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
