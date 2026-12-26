import type {
  ScanHandler,
  ScanStartHandler,
  Scanner,
} from '@/application/ports/scanner';

export const SCAN_IDLE_MS = 500;
export const SCAN_WATCH_MS = 50;

export type HidScanner = Scanner & {
  attach: (node: HTMLTextAreaElement | null) => void;
};

export function createHidScanner(
  idleMs = SCAN_IDLE_MS,
  watchMs = SCAN_WATCH_MS,
): HidScanner {
  let node: HTMLTextAreaElement | null = null;
  let armed = false;
  let scanInProgress = false;
  let lastSeenValue = '';
  let idleTimer: ReturnType<typeof setTimeout> | null = null;
  let watchTimer: ReturnType<typeof setInterval> | null = null;
  const handlers = new Set<ScanHandler>();
  const startHandlers = new Set<ScanStartHandler>();

  function holdViewport() {
    if (window.scrollX !== 0 || window.scrollY !== 0) {
      window.scrollTo(0, 0);
    }
  }

  function focusCapture() {
    if (node && document.contains(node)) {
      node.focus({ preventScroll: true });
      holdViewport();
    }
  }

  function clearIdleTimer() {
    if (idleTimer !== null) {
      clearTimeout(idleTimer);
      idleTimer = null;
    }
  }

  function stopWatching() {
    if (watchTimer !== null) {
      clearInterval(watchTimer);
      watchTimer = null;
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
    lastSeenValue = '';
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

  function noteCapturedValue() {
    const value = node?.value ?? '';
    lastSeenValue = value;
    if (value.length === 0) {
      return;
    }
    if (!scanInProgress) {
      scanInProgress = true;
      notifyScanStart();
    }
    clearIdleTimer();
    idleTimer = setTimeout(completeScan, idleMs);
    holdViewport();
  }

  function handleInput() {
    noteCapturedValue();
  }

  function observeCapture() {
    if (!armed || !node) {
      return;
    }
    if (node.value !== lastSeenValue) {
      noteCapturedValue();
      return;
    }
    holdViewport();
  }

  function startWatching() {
    if (watchTimer !== null) {
      return;
    }
    lastSeenValue = node?.value ?? '';
    watchTimer = setInterval(observeCapture, watchMs);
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
    stopWatching();
    scanInProgress = false;
    lastSeenValue = '';
    node = null;
  }

  return {
    arm() {
      armed = true;
      if (node && !scanInProgress) {
        node.value = '';
        lastSeenValue = '';
      }
      focusCapture();
      startWatching();
    },
    disarm() {
      armed = false;
      scanInProgress = false;
      clearIdleTimer();
      stopWatching();
      node?.blur();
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
        startWatching();
      }
    },
  };
}
