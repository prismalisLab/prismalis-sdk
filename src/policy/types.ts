import type { TransactionInstruction } from "@solana/web3.js";
import type { SimulationResult } from "../transactions/simulate.js";

export type PolicyContext = {
  primitive: string;
  instruction: TransactionInstruction;
  simulation?: SimulationResult;
  metadata?: Record<string, unknown>;
};

export type Policy = {
  name: string;
  beforeExecute?: (ctx: PolicyContext) => void | Promise<void>;
  afterExecute?: (ctx: PolicyContext) => void | Promise<void>;
};
