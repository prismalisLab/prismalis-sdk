export const PRISMALIS_ERROR_CODES = {
  Unknown: "Unknown",
  InvalidArgument: "InvalidArgument",
  MissingSigner: "MissingSigner",
  PolicyRejected: "PolicyRejected",
  SimulationFailed: "SimulationFailed",
  RpcError: "RpcError",
  ProgramError: "ProgramError"
} as const;

export type PrismalisErrorCode = (typeof PRISMALIS_ERROR_CODES)[keyof typeof PRISMALIS_ERROR_CODES];
