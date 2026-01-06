import { PublicKey, type Signer } from "@solana/web3.js";
import { PrismalisError } from "../errors/PrismalisError.js";
import { PRISMALIS_ERROR_CODES } from "../errors/codes.js";

export function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new PrismalisError(PRISMALIS_ERROR_CODES.InvalidArgument, message);
}

export function assertPublicKey(value: unknown, name: string): asserts value is PublicKey {
  assert(value instanceof PublicKey, `${name} must be a PublicKey`);
}

export function assertSigner(value: unknown, name: string): asserts value is Signer {
  const maybe = value as Partial<Signer> | undefined;
  assert(!!maybe?.publicKey && typeof maybe?.secretKey !== "undefined", `${name} must be a Signer`);
}
