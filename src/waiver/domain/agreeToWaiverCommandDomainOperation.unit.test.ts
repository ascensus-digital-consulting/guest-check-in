import {
  ensuresEmail,
  ensuresNonEmptyString,
  ensuresPhoneNumber,
  type Email,
  type NonEmptyString,
  type PhoneNumber,
} from '@internal/branded-types';
import { PreconditionViolationError } from '@internal/design-by-contract';
import { Empty } from '@internal/empty';
import { describe, expect, it } from 'vitest';
import type { Clock } from '@internal/clock';
import type { AgreeToWaiverCommandDomainInput } from './AgreeToWaiverCommandDomainInput';
import { agreeToWaiverCommandDomainOperation } from './agreeToWaiverCommandDomainOperation';

const agreedAt = new Date('2026-12-30T18:54:00.000Z');

const clock: Clock = {
  now: () => agreedAt,
};

const validInput: AgreeToWaiverCommandDomainInput = {
  firstName: ensuresNonEmptyString('Ada'),
  lastName: ensuresNonEmptyString('Lovelace'),
  email: ensuresEmail('ada@example.com'),
  phoneNumber: ensuresPhoneNumber('+1 (555) 010-1234'),
  waiver: ensuresNonEmptyString('Club waiver text'),
  accepted: true,
};

describe('agreeToWaiverCommandDomainOperation', () => {
  it('records an agreement with the combined name and clock instant', () => {
    const agreement = agreeToWaiverCommandDomainOperation(validInput, clock);

    expect(agreement).toEqual({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      phoneNumber: '(555) 010-1234',
      waiver: 'Club waiver text',
      agreedAt,
    });
    expect(agreement.agreedAt).toBe(agreedAt);
  });

  it('throws when firstName is not already a NonEmptyString', () => {
    expect(() =>
      agreeToWaiverCommandDomainOperation(
        { ...validInput, firstName: Empty as NonEmptyString },
        clock,
      ),
    ).toThrow(PreconditionViolationError);
  });

  it('throws when lastName is not already a NonEmptyString', () => {
    expect(() =>
      agreeToWaiverCommandDomainOperation(
        { ...validInput, lastName: Empty as NonEmptyString },
        clock,
      ),
    ).toThrow(PreconditionViolationError);
  });

  it('throws when email is not already an Email', () => {
    expect(() =>
      agreeToWaiverCommandDomainOperation(
        { ...validInput, email: 'not-an-email' as Email },
        clock,
      ),
    ).toThrow(PreconditionViolationError);
  });

  it('throws when phoneNumber is not already a PhoneNumber', () => {
    expect(() =>
      agreeToWaiverCommandDomainOperation(
        { ...validInput, phoneNumber: '123' as PhoneNumber },
        clock,
      ),
    ).toThrow(PreconditionViolationError);
  });

  it('throws when waiver is not already a NonEmptyString', () => {
    expect(() =>
      agreeToWaiverCommandDomainOperation(
        { ...validInput, waiver: Empty as NonEmptyString },
        clock,
      ),
    ).toThrow(PreconditionViolationError);
  });

  it('throws when accepted is not already true', () => {
    expect(() =>
      agreeToWaiverCommandDomainOperation(
        { ...validInput, accepted: false },
        clock,
      ),
    ).toThrow(PreconditionViolationError);
  });
});
