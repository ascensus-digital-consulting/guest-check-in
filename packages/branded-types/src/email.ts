import { checkInvariant } from '@internal/design-by-contract';

declare const emailBrand: unique symbol;

export type Email = string & {
  readonly [emailBrand]: true;
};

const EMAIL_MESSAGE = 'Email must be a non-empty address containing @';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

export function isEmail(value: unknown): boolean {
  return typeof value === 'string' && EMAIL_PATTERN.test(value.trim());
}

export function ensuresEmail(value: unknown): Email {
  checkInvariant(value, isEmail, EMAIL_MESSAGE);
  return (value as string).trim() as Email;
}
