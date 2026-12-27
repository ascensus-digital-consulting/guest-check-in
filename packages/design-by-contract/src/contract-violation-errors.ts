export type ContractClause = 'precondition' | 'postcondition' | 'invariant';

export abstract class ContractViolationError extends Error {
  abstract readonly clause: ContractClause;

  constructor(message: string) {
    super(message);
    this.name = 'ContractViolationError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class PreconditionViolationError extends ContractViolationError {
  readonly clause = 'precondition';

  constructor(message: string) {
    super(message);
    this.name = 'PreconditionViolationError';
  }
}

export class PostconditionViolationError extends ContractViolationError {
  readonly clause = 'postcondition';

  constructor(message: string) {
    super(message);
    this.name = 'PostconditionViolationError';
  }
}

export class InvariantViolationError extends ContractViolationError {
  readonly clause = 'invariant';

  constructor(message: string) {
    super(message);
    this.name = 'InvariantViolationError';
  }
}
