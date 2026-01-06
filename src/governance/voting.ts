import type { PublicKey, TransactionInstruction } from "@solana/web3.js";
import type { PrismalisClient } from "../client/PrismalisClient.js";
import { InstructionBuilder } from "../transactions/InstructionBuilder.js";
import { TransactionComposer } from "../transactions/TransactionComposer.js";
import { signTransaction, type SignerBundle } from "../transactions/signers.js";
import { simulateVersioned, type SimulationResult } from "../transactions/simulate.js";
import { PrismalisError } from "../errors/PrismalisError.js";
import { PRISMALIS_ERROR_CODES } from "../errors/codes.js";

export type CastVoteArgs = {
  client: PrismalisClient;
  payer: PublicKey;
  accounts: {
    governance: PublicKey;
    voter: PublicKey;
  };
  data: Buffer;
  signers: SignerBundle;
};

export function castVote(args: CastVoteArgs) {
  return {
    buildInstruction(): TransactionInstruction {
      const programId = args.client.programs.governance;
      if (!programId) throw new PrismalisError(PRISMALIS_ERROR_CODES.InvalidArgument, "governance programId not configured");
      return InstructionBuilder.build({
        programId,
        keys: [
          { pubkey: args.accounts.governance, isSigner: false, isWritable: true },
          { pubkey: args.accounts.voter, isSigner: true, isWritable: false }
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

      if (args.client.policyEngine) {
        await args.client.policyEngine.runBefore({ primitive: "governance.castVote", instruction: ix });
      }
      const sig = await args.client.connection.sendTransaction(signed, { skipPreflight: true });
      if (args.client.policyEngine) {
        await args.client.policyEngine.runAfter({ primitive: "governance.castVote", instruction: ix });
      }
      return sig;
    }
  };
}
