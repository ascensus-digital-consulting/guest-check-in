import { Empty } from '@internal/empty';
import { ResultKind } from '@internal/result';
import { describe, expect, it, vi } from 'vitest';
import type { AgreeToWaiverCommandDrivingPort } from '../port/AgreeToWaiverCommandDrivingPort';
import { agreeToWaiverCommandDrivingAdapter } from './agreeToWaiverCommandDrivingAdapter';

const validInput = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  waiver: 'Club waiver text',
  accepted: true,
};

describe('agreeToWaiverCommandDrivingAdapter', () => {
  it('hands an accepted payload to the command port', async () => {
    const command = vi.fn<AgreeToWaiverCommandDrivingPort>(async () => {});

    const result = await agreeToWaiverCommandDrivingAdapter(
      validInput,
      command,
    );

    expect(command).toHaveBeenCalledTimes(1);
    expect(command).toHaveBeenCalledWith(validInput);
    expect(result).toEqual({
      kind: ResultKind.Ok,
      value: validInput,
    });
  });

  it('hands the trimmed payload the schema accepted', async () => {
    const command = vi.fn<AgreeToWaiverCommandDrivingPort>(async () => {});

    const result = await agreeToWaiverCommandDrivingAdapter(
      {
        ...validInput,
        firstName: ' Ada ',
        lastName: ' Lovelace ',
        waiver: ' Club waiver text ',
      },
      command,
    );

    expect(command).toHaveBeenCalledWith(validInput);
    expect(result).toEqual({
      kind: ResultKind.Ok,
      value: validInput,
    });
  });

  it('returns invalidInput and does not call the port when the schema rejects', async () => {
    const command = vi.fn<AgreeToWaiverCommandDrivingPort>(async () => {});

    const result = await agreeToWaiverCommandDrivingAdapter(
      {
        ...validInput,
        firstName: Empty,
      },
      command,
    );

    expect(command).not.toHaveBeenCalled();
    expect(result).toEqual({
      kind: ResultKind.Err,
      error: 'invalidInput',
    });
  });

  it('returns invalidInput when the waiver has not been accepted', async () => {
    const command = vi.fn<AgreeToWaiverCommandDrivingPort>(async () => {});

    const result = await agreeToWaiverCommandDrivingAdapter(
      {
        ...validInput,
        accepted: false,
      },
      command,
    );

    expect(command).not.toHaveBeenCalled();
    expect(result).toEqual({
      kind: ResultKind.Err,
      error: 'invalidInput',
    });
  });
});
