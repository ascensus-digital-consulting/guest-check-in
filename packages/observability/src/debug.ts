export type DebugLoggingInput = {
  nodeEnv?: string;
  vercelEnv?: string;
  logDebug?: string;
};

export function isDebugLoggingEnabled(input: DebugLoggingInput): boolean {
  if (input.nodeEnv === 'development') {
    return true;
  }

  if (input.vercelEnv === 'development') {
    return true;
  }

  return input.logDebug === '1' || input.logDebug === 'true';
}
