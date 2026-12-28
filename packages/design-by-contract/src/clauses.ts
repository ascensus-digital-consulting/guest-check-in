import {
  InvariantViolationError,
  PostconditionViolationError,
  PreconditionViolationError,
} from './contract-violation-errors';

export function checkPrecondition<T>(
  value: T,
  predicate: (value: T) => boolean,
  message: string,
): void {
  if (predicate(value) !== true) {
    throw new PreconditionViolationError(message);
  }
}

export function checkPostcondition<T>(
  value: T,
  predicate: (value: T) => boolean,
  message: string,
): void {
  if (predicate(value) !== true) {
    throw new PostconditionViolationError(message);
  }
}

export function checkInvariant<T>(
  value: T,
  predicate: (value: T) => boolean,
  message: string,
): void {
  if (predicate(value) !== true) {
    throw new InvariantViolationError(message);
  }
}
