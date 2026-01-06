import {
  ComputeBudgetProgram,
  TransactionMessage,
  VersionedTransaction
} from "@solana/web3.js";

import type { Connection, PublicKey, TransactionInstruction } from "@solana/web3.js";

export type ComputeBudgetOptions = {
  unitLimit?: number;
  microLamports?: number;
};

export type ComposeOptions = {
  payer: PublicKey;
  instructions: TransactionInstruction[];
  computeBudget?: ComputeBudgetOptions;
};

export class TransactionComposer {
  static async buildVersioned(connection: Connection, options: ComposeOptions): Promise<VersionedTransaction> {
    const { blockhash } = await connection.getLatestBlockhash("confirmed");

    const computeIxs: TransactionInstruction[] = [];
    if (options.computeBudget?.unitLimit !== undefined) {
      computeIxs.push(ComputeBudgetProgram.setComputeUnitLimit({ units: options.computeBudget.unitLimit }));
    }
    if (options.computeBudget?.microLamports !== undefined) {
      computeIxs.push(ComputeBudgetProgram.setComputeUnitPrice({ microLamports: options.computeBudget.microLamports }));
    }

    const msg = new TransactionMessage({
      payerKey: options.payer,
      recentBlockhash: blockhash,
      instructions: [...computeIxs, ...options.instructions]
    }).compileToV0Message();

    return new VersionedTransaction(msg);
  }
}
