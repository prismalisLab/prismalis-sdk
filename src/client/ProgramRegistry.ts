import { PublicKey } from "@solana/web3.js";
import type { SupportedCluster } from "./ConnectionManager.js";

export type ProgramIds = {
  cluster: SupportedCluster;
  prismalis: PublicKey;
  governance?: PublicKey;
};

export type ProgramIdsStrings = {
  cluster: SupportedCluster;
  prismalisProgramId: string;
  governanceProgramId?: string;
};

export function programIdsFromStrings(input: ProgramIdsStrings): ProgramIds {
  const ids: ProgramIds = {
    cluster: input.cluster,
    prismalis: new PublicKey(input.prismalisProgramId)
  };
  if (input.governanceProgramId) ids.governance = new PublicKey(input.governanceProgramId);
  return ids;
}

export class ProgramRegistry {
  readonly programs: ProgramIds;

  constructor(programs: ProgramIds) {
    this.programs = programs;
  }

  get cluster(): SupportedCluster {
    return this.programs.cluster;
  }

  get prismalis(): PublicKey {
    return this.programs.prismalis;
  }

  get governance(): PublicKey | undefined {
    return this.programs.governance;
  }

  static defaultForCluster(cluster: SupportedCluster): ProgramRegistry {
    // Explicit placeholders. Consumers must override with real program IDs.
    const placeholder = "11111111111111111111111111111111";
    return new ProgramRegistry(
      programIdsFromStrings({
        cluster,
        prismalisProgramId: placeholder
      })
    );
  }
}
