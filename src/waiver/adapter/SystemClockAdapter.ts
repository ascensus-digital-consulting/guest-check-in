import type { Clock } from '../port/Clock';

export const SystemClockAdapter: Clock = {
  now: () => new Date(),
};
