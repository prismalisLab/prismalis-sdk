import { describe, expect, it } from "vitest";
import { PublicKey } from "@solana/web3.js";
import { validateFeeRoutes } from "../../../src/primitives/settlement/feeRouter.js";

describe("validateFeeRoutes", () => {
  it("accepts routes that sum to 10000 bps", () => {
    validateFeeRoutes([
      { recipient: new PublicKey("11111111111111111111111111111111"), bps: 2500 },
      { recipient: new PublicKey("11111111111111111111111111111111"), bps: 7500 }
    ]);
  });

  it("throws when routes do not sum to 10000", () => {
    expect(() =>
      validateFeeRoutes([
        { recipient: new PublicKey("11111111111111111111111111111111"), bps: 1000 },
        { recipient: new PublicKey("11111111111111111111111111111111"), bps: 1000 }
      ])
    ).toThrow(/sum to 10000/);
  });
});
