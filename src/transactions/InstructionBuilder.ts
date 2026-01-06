import { TransactionInstruction, type AccountMeta, type PublicKey } from "@solana/web3.js";
import { assert } from "../utils/assertions.js";

export type InstructionBuilderInput = {
  programId: PublicKey;
  keys: AccountMeta[];
  data: Buffer;
};

export class InstructionBuilder {
  static build(input: InstructionBuilderInput): TransactionInstruction {
    assert(input.keys.length > 0, "Instruction keys must be non-empty");
    return new TransactionInstruction({
      programId: input.programId,
      keys: input.keys,
      data: input.data
    });
  }
}
