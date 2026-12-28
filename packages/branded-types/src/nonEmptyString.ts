import { checkInvariant } from '@internal/design-by-contract';

declare const nonEmptyStringBrand: unique symbol;

export type NonEmptyString = string & {
  readonly [nonEmptyStringBrand]: true;
};

const NON_EMPTY_STRING_MESSAGE = 'NonEmptyString must be a non-empty string';

export function isNonEmptyString(value: unknown): boolean {
  return typeof value === 'string' && value.trim().length > 0;
}

export function ensuresNonEmptyString(value: unknown): NonEmptyString {
  checkInvariant(value, isNonEmptyString, NON_EMPTY_STRING_MESSAGE);
  return value as NonEmptyString;
}
