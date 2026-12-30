import { describe, expect, it } from 'vitest';
import { SystemClockAdapter } from './systemClockAdapter';

describe('SystemClockAdapter', () => {
  it('returns the current instant', () => {
    const before = Date.now();
    const instant = SystemClockAdapter.now();
    const after = Date.now();

    expect(instant).toBeInstanceOf(Date);
    expect(Number.isNaN(instant.getTime())).toBe(false);
    expect(instant.getTime()).toBeGreaterThanOrEqual(before);
    expect(instant.getTime()).toBeLessThanOrEqual(after);
  });
});
