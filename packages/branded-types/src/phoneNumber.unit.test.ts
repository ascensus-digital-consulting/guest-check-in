import { InvariantViolationError } from '@internal/design-by-contract';
import { describe, expect, expectTypeOf, it } from 'vitest';
import {
  ensuresPhoneNumber,
  isPhoneNumber,
  type PhoneNumber,
} from './index';

describe('isPhoneNumber', () => {
  it('accepts a 10-digit US number in common formats', () => {
    expect(isPhoneNumber('5550101234')).toBe(true);
    expect(isPhoneNumber('(555) 010-1234')).toBe(true);
    expect(isPhoneNumber('555-010-1234')).toBe(true);
  });

  it('accepts an 11-digit US number that starts with country code 1', () => {
    expect(isPhoneNumber('15550101234')).toBe(true);
    expect(isPhoneNumber('+1 (555) 010-1234')).toBe(true);
    expect(isPhoneNumber('1-555-010-1234')).toBe(true);
  });

  it('rejects values that are not US phone numbers', () => {
    expect(isPhoneNumber('123')).toBe(false);
    expect(isPhoneNumber('555010123')).toBe(false);
    expect(isPhoneNumber('25550101234')).toBe(false);
    expect(isPhoneNumber('155501012345')).toBe(false);
    expect(isPhoneNumber('phone')).toBe(false);
    expect(isPhoneNumber(null)).toBe(false);
  });
});

describe('ensuresPhoneNumber', () => {
  it('returns a branded US phone number in (123) 456-7890 form', () => {
    const value = ensuresPhoneNumber('5550101234');

    expect(value).toBe('(555) 010-1234');
    expect(ensuresPhoneNumber('+1 (555) 010-1234')).toBe('(555) 010-1234');
    expect(ensuresPhoneNumber('1-555-010-1234')).toBe('(555) 010-1234');
    expectTypeOf(value).toEqualTypeOf<PhoneNumber>();
  });

  it('throws InvariantViolationError when the invariant does not hold', () => {
    expect(() => {
      ensuresPhoneNumber('123');
    }).toThrow(InvariantViolationError);

    expect(() => {
      ensuresPhoneNumber('25550101234');
    }).toThrow(InvariantViolationError);
  });
});

describe('PhoneNumber assignability', () => {
  it('is a string, and a raw string is not a PhoneNumber', () => {
    const value = ensuresPhoneNumber('5550101234');
    const asString: string = value;

    expect(asString).toBe('(555) 010-1234');
    expectTypeOf<PhoneNumber>().toMatchTypeOf<string>();
    expectTypeOf<string>().not.toMatchTypeOf<PhoneNumber>();
  });
});
