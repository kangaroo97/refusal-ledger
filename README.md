# Refusal Ledger

Evidence-based dispute decisions for Indonesian UMKM sellers. Not an AI that refuses refunds: a decision system that checks evidence first, decides APPROVE / REQUEST EVIDENCE / DECLINE with cited reasons, writes a customer-safe explanation, and records every decision in an append-only hash-chained ledger.

## Run
`npm run serve` then open http://localhost:8080 (mobile-first PWA, works offline after first load).

## Test
`npm test` — 8 tests: three fixtures (approve / request evidence / decline), prompt-injection defense (customer message is data only, flagged, never changes the decision), hash-chain determinism, missing-evidence listing.

## How it decides
Deterministic rules + missing-evidence check (engine.js, policy-v1: 7-day refund window). The LLM is never the sole decider. History entries chain SHA-256 hashes (prev → hash) in localStorage; tampering breaks the chain.

## Built with
OpenCode routed through Fireworks Nexus (Nexus Auto, open weights) during the Fireworks Ultra-fast Buildathon build window.
