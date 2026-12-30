import type { Clock } from '@internal/clock';
import { InvariantViolationError } from '@internal/design-by-contract';
import { Empty } from '@internal/empty';
import { describe, expect, it, vi } from 'vitest';
import type { AgreeToWaiverCommandDrivenPort } from '../port/AgreeToWaiverCommandDrivenPort';
import type { AgreeToWaiverCommandPayload } from '../port/AgreeToWaiverCommandDrivingPort';
import { agreeToWaiverCommandHandler } from './agreeToWaiverCommandHandler';

const agreedAt = new Date('2026-12-30T18:54:00.000Z');

const clock: Clock = {
  now: () => agreedAt,
};

const validPayload: AgreeToWaiverCommandPayload = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  waiver: 'Club waiver text',
  accepted: true,
};

describe('agreeToWaiverCommandHandler', () => {
  it('writes the translated agreement using the clock instant', async () => {
    const writeAgreement = vi.fn<AgreeToWaiverCommandDrivenPort>(
      async () => {},
    );
    const command = agreeToWaiverCommandHandler(clock, writeAgreement);

    await command(validPayload);

    expect(writeAgreement).toHaveBeenCalledTimes(1);
    expect(writeAgreement).toHaveBeenCalledWith({
      name: 'Ada Lovelace',
      waiver: 'Club waiver text',
      agreedAt,
    });
    expect(writeAgreement.mock.calls[0]?.[0].agreedAt).toBe(agreedAt);
  });

  it('does not write when inbound translation cannot mint a branded name', async () => {
    const writeAgreement = vi.fn<AgreeToWaiverCommandDrivenPort>(
      async () => {},
    );
    const command = agreeToWaiverCommandHandler(clock, writeAgreement);

    await expect(
      command({
        ...validPayload,
        firstName: Empty,
      }),
    ).rejects.toThrow(InvariantViolationError);

    expect(writeAgreement).not.toHaveBeenCalled();
  });

  it('propagates a driven write failure', async () => {
    const writeFailure = new Error('store unavailable');
    const writeAgreement = vi.fn<AgreeToWaiverCommandDrivenPort>(async () => {
      throw writeFailure;
    });
    const command = agreeToWaiverCommandHandler(clock, writeAgreement);

    await expect(command(validPayload)).rejects.toBe(writeFailure);
  });
});
