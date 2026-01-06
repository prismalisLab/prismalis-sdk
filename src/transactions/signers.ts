import { type Signer, Transaction, VersionedTransaction } from "@solana/web3.js";
import type { WalletContext } from "../client/WalletContext.js";
import { PrismalisError } from "../errors/PrismalisError.js";
import { PRISMALIS_ERROR_CODES } from "../errors/codes.js";

export type SignerBundle = {
  payer: Signer;
  additionalSigners?: Signer[];
  wallet?: WalletContext;
};

export async function signTransaction(
  tx: Transaction,
  bundle: SignerBundle
): Promise<Transaction>;
export async function signTransaction(
  tx: VersionedTransaction,
  bundle: SignerBundle
): Promise<VersionedTransaction>;
export async function signTransaction(
  tx: Transaction | VersionedTransaction,
  bundle: SignerBundle
): Promise<Transaction | VersionedTransaction> {
  const signers = [bundle.payer, ...(bundle.additionalSigners ?? [])];

  if (tx instanceof Transaction) {
    tx.partialSign(...signers);
    if (bundle.wallet?.signTransaction) {
      const signed = await bundle.wallet.signTransaction(tx);
      if (!(signed instanceof Transaction)) {
        throw new PrismalisError(PRISMALIS_ERROR_CODES.MissingSigner, "wallet.signTransaction returned non-legacy tx");
      }
      return signed;
    }
    return tx;
  }

  tx.sign(signers);
  if (bundle.wallet?.signTransaction) {
    const signed = await bundle.wallet.signTransaction(tx);
    if (!(signed instanceof VersionedTransaction)) {
      throw new PrismalisError(PRISMALIS_ERROR_CODES.MissingSigner, "wallet.signTransaction returned non-versioned tx");
    }
    return signed;
  }
  return tx;
}
