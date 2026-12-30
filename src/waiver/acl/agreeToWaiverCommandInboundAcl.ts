import { ensuresNonEmptyString } from '@internal/branded-types';
import type { AgreeToWaiverCommandDomainInput } from '../domain/types/AgreeToWaiverCommandDomainInput';
import type { AgreeToWaiverCommandPayload } from '../port/AgreeToWaiverCommandDrivingPort';

/**
 * Translates an accepted agree-to-waiver payload into domain input.
 *
 * The Zod schema has already accepted first name, last name, waiver text, and
 * `accepted: true`. This layer mints branded names and waiver text. It does not
 * enforce waiver acceptance.
 */
export function agreeToWaiverCommandInboundAcl(
  payload: AgreeToWaiverCommandPayload,
): AgreeToWaiverCommandDomainInput {
  return {
    firstName: ensuresNonEmptyString(payload.firstName),
    lastName: ensuresNonEmptyString(payload.lastName),
    waiver: ensuresNonEmptyString(payload.waiver),
    accepted: payload.accepted,
  };
}
