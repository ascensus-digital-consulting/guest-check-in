import {
  ensuresEmail,
  ensuresNonEmptyString,
  ensuresPhoneNumber,
  isEmail,
  isNonEmptyString,
  isPhoneNumber,
} from '@internal/branded-types';
import { Err, Ok, type Result } from '@internal/result';
import type { AgreeToWaiverCommandDomainInput } from '../../domain/AgreeToWaiverCommandDomainInput';
import type { AgreeToWaiverCommandInboundAclFailure } from './AgreeToWaiverCommandInboundAclFailure';
import type { AgreeToWaiverCommandPayload } from './AgreeToWaiverCommandPayload';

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

  if (!isEmail(payload.email)) {
    return Err('invalidEmail');
  }

  if (!isPhoneNumber(payload.phoneNumber)) {
    return Err('invalidPhoneNumber');
  }

  if (!isNonEmptyString(payload.waiver)) {
    return Err('invalidWaiver');
  }

  return Ok({
    firstName: ensuresNonEmptyString(firstName),
    lastName: ensuresNonEmptyString(lastName),
    email: ensuresEmail(payload.email),
    phoneNumber: ensuresPhoneNumber(payload.phoneNumber),
    waiver: ensuresNonEmptyString(payload.waiver),
    accepted: payload.accepted,
  });
}
