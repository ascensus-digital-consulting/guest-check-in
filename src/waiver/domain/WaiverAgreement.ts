import type {
  Email,
  NonEmptyString,
  PhoneNumber,
} from '@internal/branded-types';

export type WaiverAgreement = {
  name: NonEmptyString;
  email: Email;
  phoneNumber: PhoneNumber;
  waiver: NonEmptyString;
  agreedAt: Date;
};
