import type { NonEmptyString } from '@internal/branded-types';

export type WaiverAgreement = {
  name: NonEmptyString;
  waiver: NonEmptyString;
  agreedAt: Date;
};
