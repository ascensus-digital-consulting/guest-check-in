import type {
  ScanHandler,
  ScanStartHandler,
  Scanner,
} from '@/application/ports/scanner';

export const SCAN_IDLE_MS = 500;

export type HidScanner = Scanner & {
  attach: (node: HTMLTextAreaElement | null) => void;
};

export function createHidScanner(idleMs = SCAN_IDLE_MS): HidScanner {
  let node: HTMLTextAreaElement | null = null;
  let armed = false;
  let scanInProgress = false;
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
      return;
    }
    if (node) {
      node.value = '';
    }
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
      notifyScanStart();
    }
    clearIdleTimer();
    idleTimer = setTimeout(completeScan, idleMs);
  }

  function handleBlur() {
    if (!armed) {
      return;
    }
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
    node = null;
  }

  return {
    arm() {
      armed = true;
      focusCapture();
    },
    disarm() {
      armed = false;
      scanInProgress = false;
      clearIdleTimer();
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
        return;
      }
      node.addEventListener('input', handleInput);
      node.addEventListener('blur', handleBlur);
      if (armed) {
        focusCapture();
      }
    },
  };
}
