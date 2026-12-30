export type OrchestratorSteps<
  TPayload,
  TInboundAclResult,
  TDomainOperatorResult,
  TOutboundAclResult,
  TStatus,
> = {
  payload: TPayload;
  inboundAcl: (payload: TPayload) => TInboundAclResult;
  domainOperator: (input: TInboundAclResult) => TDomainOperatorResult;
  outboundAcl: (input: TDomainOperatorResult) => TOutboundAclResult;
  drivenAdapter: (input: TOutboundAclResult) => TStatus;
};

export function orchestrator<
  TPayload,
  TInboundAclResult,
  TDomainOperatorResult,
  TOutboundAclResult,
  TStatus,
>({
  payload,
  inboundAcl,
  domainOperator,
  outboundAcl,
  drivenAdapter,
}: OrchestratorSteps<
  TPayload,
  TInboundAclResult,
  TDomainOperatorResult,
  TOutboundAclResult,
  TStatus
>): TStatus {
  const inboundAclResult = inboundAcl(payload);
  const domainOperatorResult = domainOperator(inboundAclResult);
  const outboundAclResult = outboundAcl(domainOperatorResult);

  return drivenAdapter(outboundAclResult);
}
