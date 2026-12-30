export type AgreeToWaiverCommandDrivenRecord = {
  name: string;
  waiver: string;
  agreedAt: Date;
};

export type AgreeToWaiverCommandDrivenPort = (
  record: AgreeToWaiverCommandDrivenRecord,
) => Promise<void>;
