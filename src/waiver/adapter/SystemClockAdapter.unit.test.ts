import { describe, expect, it } from 'vitest';
import { SystemClockAdapter } from './SystemClockAdapter';

describe('SystemClockAdapter', () => {
  it('returns the current instant', () => {
    const before = Date.now();
    const instant = SystemClockAdapter.now();
    const after = Date.now();

    expect(instant).toBeInstanceOf(Date);
    expect(instant.getTime()).toBeGreaterThanOrEqual(before);
    expect(instant.getTime()).toBeLessThanOrEqual(after);
  });
});
