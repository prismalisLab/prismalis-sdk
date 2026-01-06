import type { Connection } from "@solana/web3.js";
import { ProgramRegistry, type ProgramIds } from "./ProgramRegistry.js";
import type { PolicyEngine } from "../policy/PolicyEngine.js";
import { EventDecoder } from "../events/EventDecoder.js";
import { GovernanceClient } from "../governance/GovernanceClient.js";

export type PrismalisClientConfig = {
  connection: Connection;
  programs: ProgramIds;
  policyEngine?: PolicyEngine;
};

export class PrismalisClient {
  readonly connection: Connection;
  readonly programs: ProgramRegistry;
  readonly events: EventDecoder;
  readonly governance: GovernanceClient;
  readonly policyEngine: PolicyEngine | undefined;

  constructor(config: PrismalisClientConfig) {
    this.connection = config.connection;
    this.programs = new ProgramRegistry(config.programs);
    this.policyEngine = config.policyEngine;

    this.events = new EventDecoder();
    const govProgramId = this.programs.governance;
    this.governance = new GovernanceClient({
      connection: this.connection,
      ...(govProgramId ? { programId: govProgramId } : {})
    });
  }
}
