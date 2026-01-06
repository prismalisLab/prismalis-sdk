import { describe, expect, it } from "vitest";
import { PublicKey } from "@solana/web3.js";
import { pda, utf8Seed } from "../../src/utils/pda.js";

describe("pda", () => {
  it("derives deterministically for same seeds", () => {
    const programId = new PublicKey("BPFLoaderUpgradeab1e11111111111111111111111");
    const seeds = [utf8Seed("listing"), Buffer.from([1, 2, 3])];

    const a = pda(programId, seeds);
    const b = pda(programId, seeds);

    expect(a.bump).toBe(b.bump);
    expect(a.address.toBase58()).toBe(b.address.toBase58());
  });

  it("changes when seeds change", () => {
    const programId = new PublicKey("BPFLoaderUpgradeab1e11111111111111111111111");
    const a = pda(programId, [utf8Seed("listing"), Buffer.from([1])]);
    const b = pda(programId, [utf8Seed("listing"), Buffer.from([2])]);

    expect(a.address.toBase58()).not.toBe(b.address.toBase58());
  });
});
