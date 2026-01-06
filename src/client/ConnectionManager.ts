import { Connection, type Commitment, type ConnectionConfig, type VersionedTransaction } from "@solana/web3.js";

export const CLUSTERS = {
  devnet: "devnet",
  testnet: "testnet",
  mainnetBeta: "mainnet-beta"
} as const;

export type SupportedCluster = (typeof CLUSTERS)[keyof typeof CLUSTERS];

export type ConnectionManagerConfig = {
  commitment?: Commitment;
  confirmTransactionInitialTimeout?: number;
};

const DEFAULT_ENDPOINTS: Record<SupportedCluster, string> = {
  devnet: "https://api.devnet.solana.com",
  testnet: "https://api.testnet.solana.com",
  "mainnet-beta": "https://api.mainnet-beta.solana.com"
};

export class ConnectionManager {
  static forCluster(cluster: SupportedCluster, config: ConnectionManagerConfig = {}): Connection {
    return new Connection(DEFAULT_ENDPOINTS[cluster], ConnectionManager.toConnectionConfig(config));
  }

  static forEndpoint(endpoint: string, config: ConnectionManagerConfig = {}): Connection {
    return new Connection(endpoint, ConnectionManager.toConnectionConfig(config));
  }

  static toConnectionConfig(config: ConnectionManagerConfig): ConnectionConfig {
    return {
      commitment: config.commitment ?? "confirmed",
      ...(config.confirmTransactionInitialTimeout !== undefined
        ? { confirmTransactionInitialTimeout: config.confirmTransactionInitialTimeout }
        : {})
    };
  }

  static async simulateVersioned(connection: Connection, tx: VersionedTransaction) {
    return connection.simulateTransaction(tx, {
      sigVerify: false,
      replaceRecentBlockhash: true
    });
  }
}
