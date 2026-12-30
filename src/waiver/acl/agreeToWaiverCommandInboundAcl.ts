import {
  ensuresNonEmptyString,
  isNonEmptyString,
} from '@internal/branded-types';
import { Err, Ok, type Result } from '@internal/result';
import type { AgreeToWaiverCommandDomainInput } from '../domain/types/AgreeToWaiverCommandDomainInput';
import type { AgreeToWaiverCommandInboundAclFailure } from './types/AgreeToWaiverCommandInboundAclFailure';
import type { AgreeToWaiverCommandPayload } from './types/AgreeToWaiverCommandPayload';

export function agreeToWaiverCommandInboundAcl(
  payload: AgreeToWaiverCommandPayload,
): Result<
  AgreeToWaiverCommandDomainInput,
  AgreeToWaiverCommandInboundAclFailure
> {
  const firstName = payload.firstName.trim();
  const lastName = payload.lastName.trim();

  if (!isNonEmptyString(firstName)) {
    return Err('invalidFirstName');
  }

  if (!isNonEmptyString(lastName)) {
    return Err('invalidLastName');
  }

  if (!isNonEmptyString(payload.waiver)) {
    return Err('invalidWaiver');
  }

  return Ok({
    firstName: ensuresNonEmptyString(firstName),
    lastName: ensuresNonEmptyString(lastName),
    waiver: ensuresNonEmptyString(payload.waiver),
    accepted: payload.accepted,
  });
}
