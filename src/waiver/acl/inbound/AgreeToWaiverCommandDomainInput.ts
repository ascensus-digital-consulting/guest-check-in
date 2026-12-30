import type { NonEmptyString } from '@internal/branded-types';
import type { Email } from '../../../branded-types/Email';
import type { PhoneNumber } from '../../../branded-types/PhoneNumber';

export type AgreeToWaiverCommandDomainInput = {
  name: NonEmptyString;
  email: Email;
  phoneNumber: PhoneNumber;
  waiver: NonEmptyString;
  timeStamp: Date;
  accepted: boolean;
};
