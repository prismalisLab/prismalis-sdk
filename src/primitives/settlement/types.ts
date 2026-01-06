import type { PublicKey, TransactionInstruction } from "@solana/web3.js";
import type { SimulationResult } from "../../transactions/simulate.js";
import type { SignerBundle } from "../../transactions/signers.js";
import type { PrismalisClient } from "../../client/PrismalisClient.js";

export type SettlementAccounts = {
  settlement: PublicKey;
  payerAuthority: PublicKey;
};

export type PrimitiveAction = {
  buildInstruction(): TransactionInstruction;
  simulate(): Promise<SimulationResult>;
  execute(): Promise<string>;
};

export type SettlementPrimitiveArgs = {
  client: PrismalisClient;
  payer: PublicKey;
  accounts: SettlementAccounts;
  data: Buffer;
  signers: SignerBundle;
  metadata?: Record<string, unknown>;
};
