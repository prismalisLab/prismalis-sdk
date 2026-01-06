import type { Connection, VersionedTransaction } from "@solana/web3.js";

export type SimulationResult = {
  err: unknown;
  logs: string[] | null;
  unitsConsumed: number | null;
  returnData: { programId: string; data: [string, string] } | null;
};

export async function simulateVersioned(
  connection: Connection,
  tx: VersionedTransaction
): Promise<SimulationResult> {
  const res = await connection.simulateTransaction(tx, {
    sigVerify: false,
    replaceRecentBlockhash: true
  });

  return {
    err: res.value.err,
    logs: res.value.logs ?? null,
    unitsConsumed: res.value.unitsConsumed ?? null,
    returnData: res.value.returnData ?? null
  };
}
