import type { Connection, LogsCallback, LogsFilter } from "@solana/web3.js";

export type SubscriptionHandle = { subscriptionId: number };

export function subscribeLogs(
  connection: Connection,
  filter: LogsFilter,
  cb: LogsCallback,
  commitment: "processed" | "confirmed" | "finalized" = "confirmed"
): Promise<SubscriptionHandle> {
  return new Promise((resolve) => {
    const id = connection.onLogs(filter, cb, commitment);
    resolve({ subscriptionId: id });
  });
}

export async function unsubscribeLogs(connection: Connection, handle: SubscriptionHandle): Promise<void> {
  await connection.removeOnLogsListener(handle.subscriptionId);
}
