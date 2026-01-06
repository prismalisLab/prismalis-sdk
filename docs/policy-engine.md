# Policy Engine

The policy engine provides pluggable pre-execution and post-execution hooks.

Example:

```ts
policyEngine.register({
  name: "kyc-required",
  beforeExecute(ctx) {
    if (!ctx.metadata?.isVerified) throw new Error("not verified");
  }
});
```
