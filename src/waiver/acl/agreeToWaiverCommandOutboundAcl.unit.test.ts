import {
  ensuresNonEmptyString,
  type NonEmptyString,
} from '@internal/branded-types';
import { PreconditionViolationError } from '@internal/design-by-contract';
import { Empty } from '@internal/empty';
import { describe, expect, it } from 'vitest';
import type { WaiverAgreement } from '../domain/types/WaiverAgreement';
import { agreeToWaiverCommandOutboundAcl } from './agreeToWaiverCommandOutboundAcl';

const agreedAt = new Date('2026-12-30T18:54:00.000Z');

const validAgreement: WaiverAgreement = {
  firstName: ensuresNonEmptyString('Ada'),
  lastName: ensuresNonEmptyString('Lovelace'),
  waiver: ensuresNonEmptyString('Club waiver text'),
  agreedAt,
};

describe('agreeToWaiverCommandOutboundAcl', () => {
  it('translates a domain agreement into a store record with a combined name', () => {
    expect(agreeToWaiverCommandOutboundAcl(validAgreement)).toEqual({
      name: 'Ada Lovelace',
      waiver: 'Club waiver text',
      agreedAt,
    });
  });

  it('throws when firstName is not already a NonEmptyString', () => {
    expect(() =>
      agreeToWaiverCommandOutboundAcl({
        ...validAgreement,
        firstName: Empty as NonEmptyString,
      }),
    ).toThrow(PreconditionViolationError);
  });

  it('throws when lastName is not already a NonEmptyString', () => {
    expect(() =>
      agreeToWaiverCommandOutboundAcl({
        ...validAgreement,
        lastName: Empty as NonEmptyString,
      }),
    ).toThrow(PreconditionViolationError);
  });

  it('throws when waiver is not already a NonEmptyString', () => {
    expect(() =>
      agreeToWaiverCommandOutboundAcl({
        ...validAgreement,
        waiver: Empty as NonEmptyString,
      }),
    ).toThrow(PreconditionViolationError);
  });
});
