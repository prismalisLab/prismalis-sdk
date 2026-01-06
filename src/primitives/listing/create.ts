import type { TransactionInstruction } from "@solana/web3.js";
import { InstructionBuilder } from "../../transactions/InstructionBuilder.js";
import { TransactionComposer } from "../../transactions/TransactionComposer.js";
import { signTransaction } from "../../transactions/signers.js";
import { simulateVersioned, type SimulationResult } from "../../transactions/simulate.js";
import type { ListingPrimitiveArgs, PrimitiveAction } from "./types.js";

export function createListing(args: ListingPrimitiveArgs): PrimitiveAction {
  return {
    buildInstruction(): TransactionInstruction {
      return InstructionBuilder.build({
        programId: args.client.programs.prismalis,
        keys: [
          { pubkey: args.accounts.listing, isSigner: false, isWritable: true },
          { pubkey: args.accounts.seller, isSigner: true, isWritable: false }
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
      const sim = await this.simulate();

      if (args.client.policyEngine) {
        await args.client.policyEngine.runBefore({
          primitive: "listing.create",
          instruction: ix,
          simulation: sim,
          ...(args.metadata ? { metadata: args.metadata } : {})
        });
      }

      const tx = await TransactionComposer.buildVersioned(args.client.connection, {
        payer: args.payer,
        instructions: [ix]
      });
      const signed = await signTransaction(tx, args.signers);
      const sig = await args.client.connection.sendTransaction(signed, { skipPreflight: true });

      if (args.client.policyEngine) {
        await args.client.policyEngine.runAfter({
          primitive: "listing.create",
          instruction: ix,
          simulation: sim,
          ...(args.metadata ? { metadata: args.metadata } : {})
        });
      }
      return sig;
    }
  };
}
