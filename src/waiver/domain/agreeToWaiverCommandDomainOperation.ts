import { isNonEmptyString } from '@internal/branded-types';
import {
  checkPostcondition,
  checkPrecondition,
} from '@internal/design-by-contract';
import type { Clock } from '@internal/clock';
import type { AgreeToWaiverCommandDomainInput } from './types/AgreeToWaiverCommandDomainInput';
import type { WaiverAgreement } from './types/WaiverAgreement';

function isAccepted(value: boolean): boolean {
  return value === true;
}

/**
 * Records a waiver agreement from already-translated domain input.
 *
 * Preconditions:
 * - firstName, lastName, and waiver are already NonEmptyString
 * - accepted is already true
 *
 * Postconditions:
 * - firstName matches the input
 * - lastName matches the input
 * - waiver matches the input
 * - agreedAt is the Date returned by clock.now()
 */
export function agreeToWaiverCommandDomainOperation(
  input: AgreeToWaiverCommandDomainInput,
  clock: Clock,
): WaiverAgreement {
  checkPrecondition(
    input.firstName,
    isNonEmptyString,
    'firstName must already be a NonEmptyString',
  );
  checkPrecondition(
    input.lastName,
    isNonEmptyString,
    'lastName must already be a NonEmptyString',
  );
  checkPrecondition(
    input.waiver,
    isNonEmptyString,
    'waiver must already be a NonEmptyString',
  );
  checkPrecondition(
    input.accepted,
    isAccepted,
    'accepted must already be true',
  );

  const agreedAt = clock.now();

  const agreement: WaiverAgreement = {
    firstName: input.firstName,
    lastName: input.lastName,
    waiver: input.waiver,
    agreedAt,
  };

  checkPostcondition(
    agreement.firstName,
    (firstName) => firstName === input.firstName,
    'agreement firstName must match the input',
  );
  checkPostcondition(
    agreement.lastName,
    (lastName) => lastName === input.lastName,
    'agreement lastName must match the input',
  );
  checkPostcondition(
    agreement.waiver,
    (waiver) => waiver === input.waiver,
    'agreement must keep the supplied waiver',
  );
  checkPostcondition(
    agreement.agreedAt,
    (instant) => instant === agreedAt,
    'agreement must keep the clock instant',
  );

  return agreement;
}
