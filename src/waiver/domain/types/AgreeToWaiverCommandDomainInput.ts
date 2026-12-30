import type { NonEmptyString } from '@internal/branded-types';

export type AgreeToWaiverCommandDomainInput = {
  firstName: NonEmptyString;
  lastName: NonEmptyString;
  waiver: NonEmptyString;
  accepted: boolean;
};
