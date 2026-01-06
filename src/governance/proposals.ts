import type { PublicKey, TransactionInstruction } from "@solana/web3.js";
import type { PrismalisClient } from "../client/PrismalisClient.js";
import { InstructionBuilder } from "../transactions/InstructionBuilder.js";
import { TransactionComposer } from "../transactions/TransactionComposer.js";
import { signTransaction, type SignerBundle } from "../transactions/signers.js";
import { simulateVersioned, type SimulationResult } from "../transactions/simulate.js";
import { PrismalisError } from "../errors/PrismalisError.js";
import { PRISMALIS_ERROR_CODES } from "../errors/codes.js";

export type CreateProposalArgs = {
  client: PrismalisClient;
  payer: PublicKey;
  accounts: {
    governance: PublicKey;
    proposer: PublicKey;
  };
  // Fully explicit instruction data. Anchor-compatible callers can supply discriminator+borsh args.
  data: Buffer;
  signers: SignerBundle;
};

export function createProposal(args: CreateProposalArgs) {
  return {
    buildInstruction(): TransactionInstruction {
      const programId = args.client.programs.governance;
      if (!programId) throw new PrismalisError(PRISMALIS_ERROR_CODES.InvalidArgument, "governance programId not configured");
      return InstructionBuilder.build({
        programId,
        keys: [
          { pubkey: args.accounts.governance, isSigner: false, isWritable: true },
          { pubkey: args.accounts.proposer, isSigner: true, isWritable: false }
        ],
        data: args.data
      });
    },
    async simulate(): Promise<SimulationResult> {
      const ix = this.buildInstruction();
      const tx = await TransactionComposer.buildVersioned(args.client.connection, {
        payer: args.payer,
        instructions: [ix]
      });
      const signed = await signTransaction(tx, args.signers);
      return simulateVersioned(args.client.connection, signed);
    },
    async execute(): Promise<string> {
      const ix = this.buildInstruction();
      const tx = await TransactionComposer.buildVersioned(args.client.connection, {
        payer: args.payer,
        instructions: [ix]
      });
      const signed = await signTransaction(tx, args.signers);

      const before = args.client.policyEngine
        ? args.client.policyEngine.runBefore({ primitive: "governance.createProposal", instruction: ix })
        : Promise.resolve();
      await before;

      const sig = await args.client.connection.sendTransaction(signed, { skipPreflight: true });

      if (args.client.policyEngine) {
        await args.client.policyEngine.runAfter({ primitive: "governance.createProposal", instruction: ix });
      }
      return sig;
    }
  };
}
