import { Empty } from '@internal/empty';
import { describe, expect, it } from 'vitest';
import { agreeToWaiverCommandDrivingAdapterSchema } from './agreeToWaiverCommandDrivingAdapterSchema';

const validPayload = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  waiver: 'Club waiver text',
  accepted: true,
};

describe('agreeToWaiverCommandDrivingAdapterSchema', () => {
  it('accepts a complete waiver command payload', () => {
    expect(
      agreeToWaiverCommandDrivingAdapterSchema.safeParse(validPayload),
    ).toEqual({
      success: true,
      data: validPayload,
    });
  });

  it('trims first name, last name, and waiver', () => {
    expect(
      agreeToWaiverCommandDrivingAdapterSchema.safeParse({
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
      agreeToWaiverCommandDrivingAdapterSchema.safeParse({
        ...validPayload,
        firstName: Empty,
      }).success,
    ).toBe(false);
  });

  it('rejects a whitespace-only last name', () => {
    expect(
      agreeToWaiverCommandDrivingAdapterSchema.safeParse({
        ...validPayload,
        lastName: ' ',
      }).success,
    ).toBe(false);
  });

  it('rejects an empty waiver', () => {
    expect(
      agreeToWaiverCommandDrivingAdapterSchema.safeParse({
        ...validPayload,
        waiver: Empty,
      }).success,
    ).toBe(false);
  });

  it('rejects a payload that has not been accepted', () => {
    expect(
      agreeToWaiverCommandDrivingAdapterSchema.safeParse({
        ...validPayload,
        accepted: false,
      }).success,
    ).toBe(false);
  });
});
