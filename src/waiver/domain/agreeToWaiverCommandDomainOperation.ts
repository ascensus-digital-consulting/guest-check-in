import {
  ensuresNonEmptyString,
  isNonEmptyString,
} from '@internal/branded-types';
import {
  checkPostcondition,
  checkPrecondition,
} from '@internal/design-by-contract';
import type { Clock } from '@internal/clock';
import type { AgreeToWaiverCommandDomainInput } from './AgreeToWaiverCommandDomainInput';
import type { WaiverAgreement } from './WaiverAgreement';

function isAccepted(value: boolean): boolean {
  return value === true;
}

function fullName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`;
}

/**
 * Records a waiver agreement from already-translated domain input.
 *
 * Preconditions:
 * - firstName, lastName, and waiver are already NonEmptyString
 * - accepted is already true
 *
 * Postconditions:
 * - name is firstName and lastName joined with a space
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
  const name = ensuresNonEmptyString(fullName(input.firstName, input.lastName));

  const agreement: WaiverAgreement = {
    name,
    waiver: input.waiver,
    agreedAt,
  };

  checkPostcondition(
    agreement.name,
    (name) => name === fullName(input.firstName, input.lastName),
    'agreement name must be the supplied first and last name',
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
