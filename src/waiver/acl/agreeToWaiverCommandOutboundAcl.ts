import type { WaiverAgreement } from '../domain/types/WaiverAgreement';
import type { AgreeToWaiverCommandDrivenRecord } from '../port/AgreeToWaiverCommandDrivenPort';

export function agreeToWaiverCommandOutboundAcl(
  agreement: WaiverAgreement,
): AgreeToWaiverCommandDrivenRecord {
  return {
    name: `${agreement.firstName} ${agreement.lastName}`,
    waiver: agreement.waiver,
    agreedAt: agreement.agreedAt,
  };
}
