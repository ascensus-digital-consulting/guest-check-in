import { checkInvariant } from '@internal/design-by-contract';

declare const millisecondBrand: unique symbol;

export type Millisecond = number & {
  readonly [millisecondBrand]: true;
};

const MILLISECOND_MESSAGE = 'Millisecond must be a positive integer';

export function isMillisecond(value: unknown): boolean {
  return typeof value === 'number' && Number.isInteger(value) && value > 0;
}

export function ensuresMillisecond(value: unknown): Millisecond {
  checkInvariant(value, isMillisecond, MILLISECOND_MESSAGE);
  return value as Millisecond;
}
