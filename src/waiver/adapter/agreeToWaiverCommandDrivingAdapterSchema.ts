import { isNonEmptyString } from '@internal/branded-types';
import { z } from 'zod';

const trimmedNonEmptyString = z.string().refine(isNonEmptyString).trim();

/**
 * Trust boundary for agree-to-waiver command input.
 *
 * Accepts first name, last name, waiver text, and confirmation that agreed is true.
 */
export const agreeToWaiverCommandDrivingAdapterSchema = z.strictObject({
  firstName: trimmedNonEmptyString,
  lastName: trimmedNonEmptyString,
  waiver: trimmedNonEmptyString,
  accepted: z.literal(true),
});
