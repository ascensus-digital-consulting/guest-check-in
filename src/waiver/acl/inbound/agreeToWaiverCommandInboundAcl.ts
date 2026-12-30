import {
  ensuresNonEmptyString,
  isNonEmptyString,
} from '@internal/branded-types';
import { checkPrecondition } from '@internal/design-by-contract';
import { Err, Ok, type Result } from '@internal/result';
import { ensuresEmail, isEmail } from '../../../branded-types/Email';
import {
  ensuresPhoneNumber,
  isPhoneNumber,
} from '../../../branded-types/PhoneNumber';
import type { Clock } from '../../port/Clock';
import type { AgreeToWaiverCommandDomainInput } from './AgreeToWaiverCommandDomainInput';
import type { AgreeToWaiverCommandInboundAclFailure } from './AgreeToWaiverCommandInboundAclFailure';
import type { AgreeToWaiverCommandPayload } from './AgreeToWaiverCommandPayload';

export function agreeToWaiverCommandInboundAcl(
  payload: AgreeToWaiverCommandPayload,
  clock: Clock,
): Result<
  AgreeToWaiverCommandDomainInput,
  AgreeToWaiverCommandInboundAclFailure
> {
  const timeStamp = clock.now();

  checkPrecondition(timeStamp, isValidDate, 'clock must return a valid Date');

  const name = `${payload.firstName.trim()} ${payload.lastName.trim()}`.trim();

  if (!isNonEmptyString(name)) {
    return Err('invalidName');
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
    name: ensuresNonEmptyString(name),
    email: ensuresEmail(payload.email),
    phoneNumber: ensuresPhoneNumber(payload.phoneNumber),
    waiver: ensuresNonEmptyString(payload.waiver),
    timeStamp,
    accepted: payload.accepted,
  });
}

function isValidDate(value: unknown): value is Date {
  return value instanceof Date && !Number.isNaN(value.getTime());
}
