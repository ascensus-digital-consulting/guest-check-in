import { describe, expect, it } from 'vitest';
import { isDebugLoggingEnabled } from './index';

describe('isDebugLoggingEnabled', () => {
  it('is on when NODE_ENV is development', () => {
    expect(isDebugLoggingEnabled({ nodeEnv: 'development' })).toBe(true);
  });

  it('is on when VERCEL_ENV is development', () => {
    expect(
      isDebugLoggingEnabled({
        nodeEnv: 'production',
        vercelEnv: 'development',
      }),
    ).toBe(true);
  });

  it('is off in preview and production unless LOG_DEBUG is set', () => {
    expect(
      isDebugLoggingEnabled({
        nodeEnv: 'production',
        vercelEnv: 'preview',
      }),
    ).toBe(false);
    expect(
      isDebugLoggingEnabled({
        nodeEnv: 'production',
        vercelEnv: 'production',
      }),
    ).toBe(false);
  });

  it('is on when LOG_DEBUG is 1 or true', () => {
    expect(
      isDebugLoggingEnabled({
        nodeEnv: 'production',
        vercelEnv: 'production',
        logDebug: '1',
      }),
    ).toBe(true);
    expect(
      isDebugLoggingEnabled({
        nodeEnv: 'production',
        vercelEnv: 'preview',
        logDebug: 'true',
      }),
    ).toBe(true);
  });
});
