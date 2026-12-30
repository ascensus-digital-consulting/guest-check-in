import { Empty } from '@internal/empty';
import { ResultKind } from '@internal/result';
import { describe, expect, it } from 'vitest';
import type { Clock } from '../../port/Clock';
import { agreeToWaiverCommandInboundAcl } from './agreeToWaiverCommandInboundAcl';
import type { AgreeToWaiverCommandPayload } from './AgreeToWaiverCommandPayload';

const timeStamp = new Date('2026-12-30T15:53:00.000Z');

const clock: Clock = {
  now: () => timeStamp,
};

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
    const result = agreeToWaiverCommandInboundAcl(validPayload, clock);

    expect(result.kind).toBe(ResultKind.Ok);
    if (result.kind !== ResultKind.Ok) {
      return;
    }

    expect(result.value).toEqual({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      phoneNumber: '(555) 010-1234',
      waiver: 'Club waiver text',
      timeStamp,
      accepted: true,
    });
  });

  it('returns invalidName when the combined name is empty', () => {
    const result = agreeToWaiverCommandInboundAcl(
      { ...validPayload, firstName: ' ', lastName: Empty },
      clock,
    );

    expect(result).toEqual({ kind: ResultKind.Err, error: 'invalidName' });
  });

  it('returns invalidEmail when the email is not an address', () => {
    const result = agreeToWaiverCommandInboundAcl(
      { ...validPayload, email: 'not-an-email' },
      clock,
    );

    expect(result).toEqual({ kind: ResultKind.Err, error: 'invalidEmail' });
  });
});
