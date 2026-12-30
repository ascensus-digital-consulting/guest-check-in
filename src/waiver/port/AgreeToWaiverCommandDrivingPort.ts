export type AgreeToWaiverCommandPayload = {
  firstName: string;
  lastName: string;
  waiver: string;
  accepted: true;
};

export type AgreeToWaiverCommandDrivingPort = (
  payload: AgreeToWaiverCommandPayload,
) => Promise<void>;
