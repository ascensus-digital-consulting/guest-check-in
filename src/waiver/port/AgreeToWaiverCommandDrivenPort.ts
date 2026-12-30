import type { WaiverAgreement } from '../domain/WaiverAgreement';

export type AgreeToWaiverCommandDrivenPort = (
  agreement: WaiverAgreement,
) => Promise<void>;
