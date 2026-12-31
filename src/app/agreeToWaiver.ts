'use server';

import { SystemClockAdapter } from '@internal/clock';
import { agreeToWaiverCommandDrivenAdapter } from '@/waiver/adapter/agreeToWaiverCommandDrivenAdapter';
import { agreeToWaiverCommandDrivingAdapter } from '@/waiver/adapter/agreeToWaiverCommandDrivingAdapter';
import { agreeToWaiverCommandHandler } from '@/waiver/handler/agreeToWaiverCommandHandler';

const agreeToWaiverCommand = agreeToWaiverCommandHandler(
  SystemClockAdapter,
  agreeToWaiverCommandDrivenAdapter,
);

export async function agreeToWaiver(input: unknown) {
  return agreeToWaiverCommandDrivingAdapter(input, agreeToWaiverCommand);
}
