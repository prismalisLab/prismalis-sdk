import { PublicKey } from "@solana/web3.js";

export type Seed = Buffer | Uint8Array;

export function utf8Seed(s: string): Buffer {
  return Buffer.from(s, "utf8");
}

export function pda(programId: PublicKey, seeds: Seed[]): { address: PublicKey; bump: number } {
  const [address, bump] = PublicKey.findProgramAddressSync(seeds.map((s) => Buffer.from(s)), programId);
  return { address, bump };
}
