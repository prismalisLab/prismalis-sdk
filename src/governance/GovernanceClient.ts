import type { Connection, PublicKey } from "@solana/web3.js";

export type GovernanceClientConfig = {
  connection: Connection;
  programId?: PublicKey;
};

export class GovernanceClient {
  readonly connection: Connection;
  readonly programId: PublicKey | undefined;

  constructor(cfg: GovernanceClientConfig) {
    this.connection = cfg.connection;
    this.programId = cfg.programId;
  }
}
