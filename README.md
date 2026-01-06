# prismalis-sdk
![PRISMALIS-SDK](assets/background.png)
Headless, infra-grade Node.js/TypeScript SDK exposing Prismalis on-chain marketplace primitives as **low-level, composable protocol interfaces**.

This is designed for protocol engineers, backend services, DAOs, and infra teams that want deterministic primitives and explicit transaction control.

## Core principles

- Explicit > implicit
- Deterministic PDA derivation
- No hidden state
- Transaction-first design
- No auto-send flows and no auto-confirm logic
- Typed errors & documented failure modes
- Audit-readability over DX shortcuts

## Requirements

- Node.js >= 18
- TypeScript (strict)
- ESM package (`"type": "module"`)

## Install

```bash
pnpm add prismalis-sdk
```

## Supported clusters

- devnet
- testnet
- mainnet-beta

You must provide the correct program IDs for your target cluster.

## API contract (mandatory)

Every primitive returns an action object exposing:

- `buildInstruction(): TransactionInstruction`
- `simulate(): Promise<SimulationResult>`
- `execute(): Promise<TransactionSignature>`

Notes:

- No implicit signers (caller provides payer + additional signers).
- No implicit confirmation (caller chooses how/when to confirm).
- Simulation is available everywhere.

## Quick start (backend / services)

```ts
import { ConnectionManager, PrismalisClient, CLUSTERS, programIdsFromStrings } from "prismalis-sdk";

const connection = ConnectionManager.forCluster(CLUSTERS.devnet);

const client = new PrismalisClient({
	connection,
	programs: programIdsFromStrings({
		cluster: CLUSTERS.devnet,
		prismalisProgramId: "<REPLACE_WITH_REAL_PROGRAM_ID>"
	})
});
```

## Primitive usage (explicit transaction control)

All primitives require **explicit instruction data** (`Buffer`).

- If you use Anchor, this is typically: `discriminator + borsh(args)`.
- The SDK does not guess instruction layouts.

```ts
import { Keypair, PublicKey } from "@solana/web3.js";
import { ConnectionManager, PrismalisClient, CLUSTERS, programIdsFromStrings, listing } from "prismalis-sdk";

const connection = ConnectionManager.forCluster(CLUSTERS.devnet);
const payer = Keypair.generate();

const client = new PrismalisClient({
	connection,
	programs: programIdsFromStrings({
		cluster: CLUSTERS.devnet,
		prismalisProgramId: "<REPLACE_WITH_REAL_PROGRAM_ID>"
	})
});

const action = listing.createListing({
	client,
	payer: payer.publicKey,
	accounts: {
		listing: new PublicKey("11111111111111111111111111111111"),
		seller: payer.publicKey
	},
	data: Buffer.alloc(0),
	signers: { payer }
});

// Deterministic instruction
const ix = action.buildInstruction();

// Always available
const sim = await action.simulate();
if (sim.err) throw new Error("simulation failed");

// Returns a signature (does not auto-confirm)
const signature = await action.execute();
```

## Policy engine (pre/post execution hooks)

The policy engine is optional and pluggable.

```ts
import { PolicyEngine, PrismalisClient } from "prismalis-sdk";

const policyEngine = new PolicyEngine();

policyEngine.register({
	name: "kyc-required",
	beforeExecute(ctx) {
		if (!ctx.metadata?.isVerified) throw new Error("KYC required");
	}
});

const client = new PrismalisClient({ connection, programs, policyEngine });
```

## Event decoding (Anchor-style logs)

`EventDecoder` supports log-driven decoding (e.g. Anchor emits `Program data: <base64>` lines).

```ts
import { EventDecoder } from "prismalis-sdk";

const decoder = new EventDecoder();
decoder.register({
	name: "ListingCreated",
	discriminator: Buffer.from([0, 1, 2, 3, 4, 5, 6, 7]),
	decode(raw) {
		return { raw };
	}
});

const events = decoder.decodeLogs(["Program data: AAECAwQFBgc="]);
```

## Modules

- Client: [src/client/PrismalisClient.ts](src/client/PrismalisClient.ts), [src/client/ConnectionManager.ts](src/client/ConnectionManager.ts)
- Primitives:
	- Listing: [src/primitives/listing/index.ts](src/primitives/listing/index.ts)
	- Escrow: [src/primitives/escrow/index.ts](src/primitives/escrow/index.ts)
	- Settlement: [src/primitives/settlement/index.ts](src/primitives/settlement/index.ts)
- Transactions: [src/transactions/TransactionComposer.ts](src/transactions/TransactionComposer.ts)
- Events: [src/events/EventDecoder.ts](src/events/EventDecoder.ts)
- Policy: [src/policy/PolicyEngine.ts](src/policy/PolicyEngine.ts)
- Governance: [src/governance/GovernanceClient.ts](src/governance/GovernanceClient.ts)

## Docs

- Overview: [docs/overview.md](docs/overview.md)
- Primitives: [docs/primitives.md](docs/primitives.md)
- Governance: [docs/governance.md](docs/governance.md)
- Policy engine: [docs/policy-engine.md](docs/policy-engine.md)
- Transactions: [docs/transactions.md](docs/transactions.md)
- Events: [docs/events.md](docs/events.md)
- Security: [docs/security.md](docs/security.md)
- Audit checklist: [docs/audit-checklist.md](docs/audit-checklist.md)

## Scripts

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm test
```

## Versioned roadmap

- v0.1 — Core primitives (listing, escrow, settlement, transaction builder, event decoder)
- v0.2 — Infra expansion (policy engine, fee router, governance, indexer helpers)
- v1.0 — Audit-ready stable (API freeze, typed error registry, governance finalization, audit checklist compliance)
- v2.0 — Ecosystem layer (cross-program composability, DAO policy presets, multi-program registry)

## Non-goals

- No UI bindings
- No wallet adapters
- No token launch helpers
- No pricing oracle logic
- No off-chain escrow

## License

Apache-2.0
