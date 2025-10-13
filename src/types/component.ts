import { z } from 'zod';

export type Submittable<T> = {
  submitHandler: (props: T) => void;
};

export const provideMemberNumberValidator = z.object({
  memberNumber: z.string(),
});
export type ProvideMemberNumberInputs = z.infer<typeof provideMemberNumberValidator>;

export const acceptTermsValidator = z.object({
  termsAccepted: z.literal(true),
});
export type AcceptTermsInputs = z.infer<typeof acceptTermsValidator>;

export const registerToShootValidator = z.object({
  guestId: z.string(),
  memberNumber: z.string(),
});
export type RegisterToShootInputs = z.infer<typeof registerToShootValidator>;

export const scanIdValidator = z.object({
  firstName: z.string(),
  lastName: z.string(),
  hash: z.string(),
});
export type ScanIdInputs = z.infer<typeof scanIdValidator>;


