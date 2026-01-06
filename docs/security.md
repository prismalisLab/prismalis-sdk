# Security

## Threat model

- RPC is untrusted; always simulate and validate results.
- Do not rely on implicit fee routing.

## Assumptions

- Correct program IDs per cluster.
- Caller supplies correct instruction data encoding.

## Non-goals

- No wallet adapter support
- No UI flows
