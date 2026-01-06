import type { TransactionInstruction } from "@solana/web3.js";
import { PRISMALIS_ERROR_CODES, type PrismalisErrorCode } from "./codes.js";

export type PrismalisErrorContext = {
  cause?: unknown;
  instruction?: TransactionInstruction;
  details?: Record<string, unknown>;
};

export class PrismalisError extends Error {
  readonly code: PrismalisErrorCode;
  readonly context?: PrismalisErrorContext;

  constructor(code: PrismalisErrorCode, message: string, context?: PrismalisErrorContext) {
    super(message);
    this.name = "PrismalisError";
    this.code = code;
    if (context) this.context = context;
  }

  static unknown(message: string, cause?: unknown): PrismalisError {
    return new PrismalisError(PRISMALIS_ERROR_CODES.Unknown, message, { cause });
  }
}
