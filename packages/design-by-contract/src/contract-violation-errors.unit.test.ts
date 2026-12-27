import { describe, expect, it } from 'vitest';
import {
  ContractViolationError,
  InvariantViolationError,
  PostconditionViolationError,
  PreconditionViolationError,
} from './index';

describe('PreconditionViolationError', () => {
  it('records the precondition clause, message, and name', () => {
    const error = new PreconditionViolationError(
      'caller must supply a valid value',
    );

    expect(error).toBeInstanceOf(Error);
    expect(error).toBeInstanceOf(ContractViolationError);
    expect(error).toBeInstanceOf(PreconditionViolationError);
    expect(error).not.toBeInstanceOf(PostconditionViolationError);
    expect(error).not.toBeInstanceOf(InvariantViolationError);
    expect(error.clause).toBe('precondition');
    expect(error.message).toBe('caller must supply a valid value');
    expect(error.name).toBe('PreconditionViolationError');
  });
});

describe('PostconditionViolationError', () => {
  it('records the postcondition clause, message, and name', () => {
    const error = new PostconditionViolationError(
      'result must keep the accepted identifier',
    );

    expect(error).toBeInstanceOf(Error);
    expect(error).toBeInstanceOf(ContractViolationError);
    expect(error).toBeInstanceOf(PostconditionViolationError);
    expect(error).not.toBeInstanceOf(PreconditionViolationError);
    expect(error).not.toBeInstanceOf(InvariantViolationError);
    expect(error.clause).toBe('postcondition');
    expect(error.message).toBe('result must keep the accepted identifier');
    expect(error.name).toBe('PostconditionViolationError');
  });
});

describe('InvariantViolationError', () => {
  it('records the invariant clause, message, and name', () => {
    const error = new InvariantViolationError('text must remain non-empty');

    expect(error).toBeInstanceOf(Error);
    expect(error).toBeInstanceOf(ContractViolationError);
    expect(error).toBeInstanceOf(InvariantViolationError);
    expect(error).not.toBeInstanceOf(PreconditionViolationError);
    expect(error).not.toBeInstanceOf(PostconditionViolationError);
    expect(error.clause).toBe('invariant');
    expect(error.message).toBe('text must remain non-empty');
    expect(error.name).toBe('InvariantViolationError');
  });
});
