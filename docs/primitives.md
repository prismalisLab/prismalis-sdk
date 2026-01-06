# Primitives

Every primitive returns an action object with:

- `buildInstruction(): TransactionInstruction`
- `simulate(): Promise<SimulationResult>`
- `execute(): Promise<TransactionSignature>`

Instruction data is explicit: callers provide `data: Buffer` (e.g., Anchor discriminator + borsh args).
