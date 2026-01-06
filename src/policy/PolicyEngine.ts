import { PrismalisError } from "../errors/PrismalisError.js";
import { PRISMALIS_ERROR_CODES } from "../errors/codes.js";
import type { Policy, PolicyContext } from "./types.js";

export class PolicyEngine {
  private readonly policies: Policy[] = [];

  register(policy: Policy): void {
    this.policies.push(policy);
  }

  async runBefore(ctx: PolicyContext): Promise<void> {
    for (const p of this.policies) {
      try {
        await p.beforeExecute?.(ctx);
      } catch (cause) {
        throw new PrismalisError(PRISMALIS_ERROR_CODES.PolicyRejected, `Policy rejected: ${p.name}`, {
          cause,
          details: { policy: p.name, primitive: ctx.primitive }
        });
      }
    }
  }

  async runAfter(ctx: PolicyContext): Promise<void> {
    for (const p of this.policies) {
      try {
        await p.afterExecute?.(ctx);
      } catch (cause) {
        throw new PrismalisError(PRISMALIS_ERROR_CODES.PolicyRejected, `Policy after-hook failed: ${p.name}`, {
          cause,
          details: { policy: p.name, primitive: ctx.primitive }
        });
      }
    }
  }
}
