import type { PublicKey } from "@solana/web3.js";

export type FeeRoute = {
  recipient: PublicKey;
  bps: number;
};

export function validateFeeRoutes(routes: FeeRoute[]): void {
  const sum = routes.reduce((acc, r) => acc + r.bps, 0);
  if (sum !== 10_000) throw new Error(`fee route bps must sum to 10000, got ${sum}`);
  for (const r of routes) {
    if (r.bps < 0 || r.bps > 10_000) throw new Error(`invalid bps ${r.bps}`);
  }
}
