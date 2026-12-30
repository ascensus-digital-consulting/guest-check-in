import type { Clock } from '@internal/clock';
import { orchestrator } from '../../orchestrator/orchestrator';
import { agreeToWaiverCommandInboundAcl } from '../acl/agreeToWaiverCommandInboundAcl';
import { agreeToWaiverCommandOutboundAcl } from '../acl/agreeToWaiverCommandOutboundAcl';
import { agreeToWaiverCommandDomainOperation } from '../domain/agreeToWaiverCommandDomainOperation';
import type { AgreeToWaiverCommandDrivenPort } from '../port/AgreeToWaiverCommandDrivenPort';
import type { AgreeToWaiverCommandDrivingPort } from '../port/AgreeToWaiverCommandDrivingPort';

/**
 * Binds the agree-to-waiver command and implements the driving port.
 *
 * Closes over Clock and the driven write port, then hands the accepted payload
 * and the four pipeline steps to the generic orchestrator.
 */
export function agreeToWaiverCommandHandler(
  clock: Clock,
  writeAgreement: AgreeToWaiverCommandDrivenPort,
): AgreeToWaiverCommandDrivingPort {
  return async (payload) => {
    await orchestrator({
      payload,
      inboundAcl: agreeToWaiverCommandInboundAcl,
      domainOperator: (input) =>
        agreeToWaiverCommandDomainOperation(input, clock),
      outboundAcl: agreeToWaiverCommandOutboundAcl,
      drivenAdapter: writeAgreement,
    });
  };
}
