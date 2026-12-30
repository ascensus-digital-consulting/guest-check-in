import { checkInvariant } from '@internal/design-by-contract';
import { Empty } from '@internal/empty';

declare const phoneNumberBrand: unique symbol;

export type PhoneNumber = string & {
  readonly [phoneNumberBrand]: true;
};

const PHONE_NUMBER_MESSAGE =
  'PhoneNumber must be a 10-digit US number, optionally prefixed with country code 1';
const NON_DIGIT_PATTERN = /\D/g;
const US_NATIONAL_DIGIT_COUNT = 10;
const US_COUNTRY_CODE = '1';

export function isPhoneNumber(value: unknown): boolean {
  if (typeof value !== 'string') {
    return false;
  }

  return usNationalDigits(value) !== undefined;
}

export function ensuresPhoneNumber(value: unknown): PhoneNumber {
  checkInvariant(value, isPhoneNumber, PHONE_NUMBER_MESSAGE);

  const nationalDigits = usNationalDigits(value as string) as string;
  return formatUsPhoneNumber(nationalDigits) as PhoneNumber;
}

function usNationalDigits(value: string): string | undefined {
  const digits = value.replace(NON_DIGIT_PATTERN, Empty);

  if (digits.length === US_NATIONAL_DIGIT_COUNT) {
    return digits;
  }

  if (
    digits.length === US_NATIONAL_DIGIT_COUNT + 1 &&
    digits.startsWith(US_COUNTRY_CODE)
  ) {
    return digits.slice(1);
  }

  return undefined;
}

function formatUsPhoneNumber(nationalDigits: string): string {
  const areaCode = nationalDigits.slice(0, 3);
  const prefix = nationalDigits.slice(3, 6);
  const lineNumber = nationalDigits.slice(6);

  return `(${areaCode}) ${prefix}-${lineNumber}`;
}
