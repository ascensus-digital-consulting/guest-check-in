import type {
  Email,
  NonEmptyString,
  PhoneNumber,
} from '@internal/branded-types';

export type AgreeToWaiverCommandDomainInput = {
  name: NonEmptyString;
  email: Email;
  phoneNumber: PhoneNumber;
  waiver: NonEmptyString;
  timeStamp: Date;
  accepted: boolean;
};
