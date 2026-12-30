import { InvariantViolationError } from '@internal/design-by-contract';
import { Empty } from '@internal/empty';
import { describe, expect, it } from 'vitest';
import { agreeToWaiverCommandInboundAcl } from './agreeToWaiverCommandInboundAcl';
import type { AgreeToWaiverCommandPayload } from '../port/AgreeToWaiverCommandDrivingPort';

const validPayload: AgreeToWaiverCommandPayload = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  waiver: 'Club waiver text',
  accepted: true,
};

describe('agreeToWaiverCommandInboundAcl', () => {
  it('translates an accepted payload into domain input', () => {
    expect(agreeToWaiverCommandInboundAcl(validPayload)).toEqual({
      firstName: 'Ada',
      lastName: 'Lovelace',
      waiver: 'Club waiver text',
      accepted: true,
    });
  });

  it('throws when firstName cannot be minted as a NonEmptyString', () => {
    expect(() =>
      agreeToWaiverCommandInboundAcl({
        ...validPayload,
        firstName: Empty,
      }),
    ).toThrow(InvariantViolationError);
  });

  it('throws when lastName cannot be minted as a NonEmptyString', () => {
    expect(() =>
      agreeToWaiverCommandInboundAcl({
        ...validPayload,
        lastName: ' ',
      }),
    ).toThrow(InvariantViolationError);
  });

  it('throws when waiver cannot be minted as a NonEmptyString', () => {
    expect(() =>
      agreeToWaiverCommandInboundAcl({
        ...validPayload,
        waiver: Empty,
      }),
    ).toThrow(InvariantViolationError);
  });
});
