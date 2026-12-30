import { Empty } from '@internal/empty';
import { ResultKind } from '@internal/result';
import { describe, expect, it } from 'vitest';
import { agreeToWaiverCommandInboundAcl } from './agreeToWaiverCommandInboundAcl';
import type { AgreeToWaiverCommandPayload } from './AgreeToWaiverCommandPayload';

const validPayload: AgreeToWaiverCommandPayload = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  email: 'ada@example.com',
  phoneNumber: '+1 (555) 010-1234',
  waiver: 'Club waiver text',
  accepted: true,
};

describe('agreeToWaiverCommandInboundAcl', () => {
  it('translates a valid payload into domain input', () => {
    const result = agreeToWaiverCommandInboundAcl(validPayload);

    expect(result.kind).toBe(ResultKind.Ok);
    if (result.kind !== ResultKind.Ok) {
      return;
    }

    expect(result.value).toEqual({
      firstName: 'Ada',
      lastName: 'Lovelace',
      email: 'ada@example.com',
      phoneNumber: '(555) 010-1234',
      waiver: 'Club waiver text',
      accepted: true,
    });
  });

  it('returns invalidFirstName when the first name is empty', () => {
    const result = agreeToWaiverCommandInboundAcl({
      ...validPayload,
      firstName: ' ',
    });

    expect(result).toEqual({ kind: ResultKind.Err, error: 'invalidFirstName' });
  });

  it('returns invalidLastName when the last name is empty', () => {
    const result = agreeToWaiverCommandInboundAcl({
      ...validPayload,
      lastName: Empty,
    });

    expect(result).toEqual({ kind: ResultKind.Err, error: 'invalidLastName' });
  });

  it('returns invalidEmail when the email is not an address', () => {
    const result = agreeToWaiverCommandInboundAcl({
      ...validPayload,
      email: 'not-an-email',
    });

    expect(result).toEqual({ kind: ResultKind.Err, error: 'invalidEmail' });
  });
});
