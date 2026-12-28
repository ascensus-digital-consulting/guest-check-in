import { describe, expect, expectTypeOf, it } from 'vitest';
import { Empty } from './index';

describe('Empty', () => {
  it('is the string with no characters', () => {
    expect(Empty).toHaveLength(0);
    expect(`${Empty}guest`).toBe('guest');
  });

  it('is a string', () => {
    expectTypeOf(Empty).toEqualTypeOf<string>();
  });
});
