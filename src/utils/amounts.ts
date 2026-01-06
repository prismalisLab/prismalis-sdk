import { PrismalisError } from "../errors/PrismalisError.js";
import { PRISMALIS_ERROR_CODES } from "../errors/codes.js";

export function toU64(n: bigint, name = "amount"): bigint {
  if (n < 0n) throw new PrismalisError(PRISMALIS_ERROR_CODES.InvalidArgument, `${name} must be >= 0`);
  if (n > 0xffff_ffff_ffff_ffffn)
    throw new PrismalisError(PRISMALIS_ERROR_CODES.InvalidArgument, `${name} must fit u64`);
  return n;
}
