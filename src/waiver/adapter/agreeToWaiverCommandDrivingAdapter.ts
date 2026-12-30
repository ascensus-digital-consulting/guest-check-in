import { Err, Ok, type Result } from '@internal/result';
import type {
  AgreeToWaiverCommandDrivingPort,
  AgreeToWaiverCommandPayload,
} from '../port/AgreeToWaiverCommandDrivingPort';
import { agreeToWaiverCommandDrivingAdapterSchema } from './agreeToWaiverCommandDrivingAdapterSchema';

export type AgreeToWaiverCommandDrivingFailure = 'invalidInput';

/**
 * Trust-boundary adapter for the agree-to-waiver command.
 *
 * Runs the Zod schema, then hands the accepted payload to the command port.
 */
export async function agreeToWaiverCommandDrivingAdapter(
  input: unknown,
  command: AgreeToWaiverCommandDrivingPort,
): Promise<
  Result<AgreeToWaiverCommandPayload, AgreeToWaiverCommandDrivingFailure>
> {
  const parsed = agreeToWaiverCommandDrivingAdapterSchema.safeParse(input);

  if (!parsed.success) {
    return Err('invalidInput');
  }

  await command(parsed.data);

  return Ok(parsed.data);
}
