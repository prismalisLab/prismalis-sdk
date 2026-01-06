import type { PublicKey, Transaction, VersionedTransaction } from "@solana/web3.js";

export type WalletContext = {
  publicKey: PublicKey;
  signTransaction?: (tx: Transaction | VersionedTransaction) => Promise<Transaction | VersionedTransaction>;
  signAllTransactions?: (
    txs: Array<Transaction | VersionedTransaction>
  ) => Promise<Array<Transaction | VersionedTransaction>>;
};
