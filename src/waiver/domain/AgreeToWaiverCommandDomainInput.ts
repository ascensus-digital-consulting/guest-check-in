import type {
  Email,
  NonEmptyString,
  PhoneNumber,
} from '@internal/branded-types';

export type AgreeToWaiverCommandDomainInput = {
  firstName: NonEmptyString;
  lastName: NonEmptyString;
  email: Email;
  phoneNumber: PhoneNumber;
  waiver: NonEmptyString;
  accepted: boolean;
};
