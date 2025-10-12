import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { parse, format } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function charToNumber(char: string): number {
  if (char.length !== 1) {
    throw new Error('Input must be a single character.');
  }

  // If it's a digit
  if (/\d/.test(char)) {
    return parseInt(char, 10);
  }

  // If it's a letter: A → 10, B → 11, ... Z → 35
  if (/[A-Z]/.test(char)) {
    return char.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
  }
  if (/[a-z]/.test(char)) {
    return char.charCodeAt(0) - 'a'.charCodeAt(0) + 10;
  }

  // Otherwise, return its Unicode code point
  return char.charCodeAt(0);
}

export const toISODate = (yyMMdd: string) => {
  const parsed = parse(yyMMdd, 'yyMMdd', new Date());
  return format(parsed, 'yyyy-MM-dd');
};
