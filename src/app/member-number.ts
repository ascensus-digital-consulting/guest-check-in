import { z } from 'zod';

export const memberNumberSchema = z.object({
  memberNumber: z.string().trim().min(1, 'Enter a member number'),
});

export type MemberNumberValues = z.infer<typeof memberNumberSchema>;
