import { Empty } from '@internal/empty';
import { describe, expect, it } from 'vitest';
import { agreeToWaiverCommandSchema } from './agreeToWaiverCommandSchema';

const validPayload = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  waiver: 'Club waiver text',
  accepted: true,
};

describe('agreeToWaiverCommandSchema', () => {
  it('accepts a complete waiver command payload', () => {
    expect(agreeToWaiverCommandSchema.safeParse(validPayload)).toEqual({
      success: true,
      data: validPayload,
    });
  });

  it('trims first name, last name, and waiver', () => {
    expect(
      agreeToWaiverCommandSchema.safeParse({
        ...validPayload,
        firstName: ' Ada ',
        lastName: ' Lovelace ',
        waiver: ' Club waiver text ',
      }),
    ).toEqual({
      success: true,
      data: validPayload,
    });
  });

  it('rejects an empty first name', () => {
    expect(
      agreeToWaiverCommandSchema.safeParse({
        ...validPayload,
        firstName: Empty,
      }).success,
    ).toBe(false);
  });

  it('rejects a whitespace-only last name', () => {
    expect(
      agreeToWaiverCommandSchema.safeParse({
        ...validPayload,
        lastName: ' ',
      }).success,
    ).toBe(false);
  });

  it('rejects an empty waiver', () => {
    expect(
      agreeToWaiverCommandSchema.safeParse({
        ...validPayload,
        waiver: Empty,
      }).success,
    ).toBe(false);
  });

  it('rejects a payload that has not been accepted', () => {
    expect(
      agreeToWaiverCommandSchema.safeParse({
        ...validPayload,
        accepted: false,
      }).success,
    ).toBe(false);
  });
});
