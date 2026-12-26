export type ScanHandler = (payload: string) => void;

export type ScanStartHandler = () => void;

export type Unsubscribe = () => void;

/**
 * Driven port for a guest ID scan.
 *
 * Adapters translate device input into a payload. The application depends on
 * this contract and stays unaware of keyboards, text fields, and focus.
 */
export type Scanner = {
  /** Prepare capture. Call this from a user gesture on iPad. */
  arm: () => void;
  /** Release capture so another control can keep focus. */
  disarm: () => void;
  subscribe: (handler: ScanHandler) => Unsubscribe;
  /** Fires when capture of a new scan begins, before the payload is complete. */
  subscribeToScanStart: (handler: ScanStartHandler) => Unsubscribe;
};
