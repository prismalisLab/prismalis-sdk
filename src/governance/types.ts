import type { PublicKey, TransactionInstruction } from "@solana/web3.js";
import type { SimulationResult } from "../transactions/simulate.js";

export type GovernanceState = {
  programId: PublicKey;
};

export type GovernanceAction = {
  buildInstruction(): TransactionInstruction;
  simulate(): Promise<SimulationResult>;
  execute(): Promise<string>;
};
