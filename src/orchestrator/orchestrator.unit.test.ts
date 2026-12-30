import { describe, expect, it, vi } from 'vitest';
import { orchestrator } from './orchestrator';

describe('orchestrator', () => {
  it('runs inbound ACL, domain, outbound ACL, and driven adapter in order', () => {
    const inboundAcl = vi.fn((payload: string) => `${payload}-domain`);
    const domainOperator = vi.fn((input: string) => `${input}-agreement`);
    const outboundAcl = vi.fn((input: string) => `${input}-record`);
    const drivenAdapter = vi.fn((input: string) => `${input}-status`);

    const status = orchestrator({
      payload: 'payload',
      inboundAcl,
      domainOperator,
      outboundAcl,
      drivenAdapter,
    });

    expect(inboundAcl).toHaveBeenCalledWith('payload');
    expect(domainOperator).toHaveBeenCalledWith('payload-domain');
    expect(outboundAcl).toHaveBeenCalledWith('payload-domain-agreement');
    expect(drivenAdapter).toHaveBeenCalledWith(
      'payload-domain-agreement-record',
    );
    expect(status).toBe('payload-domain-agreement-record-status');
    expect(inboundAcl.mock.invocationCallOrder[0]).toBeLessThan(
      domainOperator.mock.invocationCallOrder[0] ?? 0,
    );
    expect(domainOperator.mock.invocationCallOrder[0]).toBeLessThan(
      outboundAcl.mock.invocationCallOrder[0] ?? 0,
    );
    expect(outboundAcl.mock.invocationCallOrder[0]).toBeLessThan(
      drivenAdapter.mock.invocationCallOrder[0] ?? 0,
    );
  });

  it('does not call later steps when an earlier step throws', () => {
    const inboundAcl = vi.fn(() => {
      throw new Error('inbound failed');
    });
    const domainOperator = vi.fn();
    const outboundAcl = vi.fn();
    const drivenAdapter = vi.fn();

    expect(() =>
      orchestrator({
        payload: 'payload',
        inboundAcl,
        domainOperator,
        outboundAcl,
        drivenAdapter,
      }),
    ).toThrow('inbound failed');

    expect(domainOperator).not.toHaveBeenCalled();
    expect(outboundAcl).not.toHaveBeenCalled();
    expect(drivenAdapter).not.toHaveBeenCalled();
  });
});
