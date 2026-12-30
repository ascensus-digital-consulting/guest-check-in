import { isNonEmptyString } from '@internal/branded-types';
import { checkPrecondition } from '@internal/design-by-contract';
import type { WaiverAgreement } from '../domain/types/WaiverAgreement';
import type { AgreeToWaiverCommandDrivenRecord } from '../port/AgreeToWaiverCommandDrivenPort';

/**
 * Translates a domain waiver agreement into a store record.
 *
 * Preconditions:
 * - firstName, lastName, and waiver are already NonEmptyString
 */
export function agreeToWaiverCommandOutboundAcl(
  agreement: WaiverAgreement,
): AgreeToWaiverCommandDrivenRecord {
  checkPrecondition(
    agreement.firstName,
    isNonEmptyString,
    'firstName must already be a NonEmptyString',
  );
  checkPrecondition(
    agreement.lastName,
    isNonEmptyString,
    'lastName must already be a NonEmptyString',
  );
  checkPrecondition(
    agreement.waiver,
    isNonEmptyString,
    'waiver must already be a NonEmptyString',
  );

  return {
    name: `${agreement.firstName} ${agreement.lastName}`,
    waiver: agreement.waiver,
    agreedAt: agreement.agreedAt,
  };
}
