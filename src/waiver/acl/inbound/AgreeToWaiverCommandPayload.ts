export type AgreeToWaiverCommandPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  waiver: string;
  accepted: boolean;
};
