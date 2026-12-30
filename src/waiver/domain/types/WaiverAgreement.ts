import type { NonEmptyString } from '@internal/branded-types';

export type WaiverAgreement = {
  firstName: NonEmptyString;
  lastName: NonEmptyString;
  waiver: NonEmptyString;
  agreedAt: Date;
};
