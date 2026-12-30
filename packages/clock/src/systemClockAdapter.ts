import { checkPostcondition } from '@internal/design-by-contract';
import type { Clock } from './clock';

function isValidDate(value: Date): boolean {
  return value instanceof Date && !Number.isNaN(value.getTime());
}

export const SystemClockAdapter: Clock = {
  now: () => {
    const instant = new Date();

    checkPostcondition(instant, isValidDate, 'clock must return a valid Date');

    return instant;
  },
};
