import {
  InvariantViolationError,
  PostconditionViolationError,
  PreconditionViolationError,
} from './contract-violation-errors';

export function checkPrecondition(
  condition: unknown,
  message: string,
): asserts condition {
  if (!condition) {
    throw new PreconditionViolationError(message);
  }
}

export function checkPostcondition(
  condition: unknown,
  message: string,
): asserts condition {
  if (!condition) {
    throw new PostconditionViolationError(message);
  }
}

export function checkInvariant(
  condition: unknown,
  message: string,
): asserts condition {
  if (!condition) {
    throw new InvariantViolationError(message);
  }
}
