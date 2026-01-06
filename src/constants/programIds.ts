import { PublicKey } from "@solana/web3.js";
import type { SupportedCluster } from "../client/ConnectionManager.js";

export type ProgramIdMap = {
  prismalis: PublicKey;
  governance?: PublicKey;
};

export const PROGRAM_IDS: Record<SupportedCluster, ProgramIdMap> = {
  devnet: {
    prismalis: new PublicKey("11111111111111111111111111111111")
  },
  testnet: {
    prismalis: new PublicKey("11111111111111111111111111111111")
  },
  "mainnet-beta": {
    prismalis: new PublicKey("11111111111111111111111111111111")
  }
};
