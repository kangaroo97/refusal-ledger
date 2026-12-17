# Refusal Ledger

Evidence-based dispute decisions for Indonesian UMKM (small business) sellers.

This is not an AI that refuses refunds. It is a decision system that checks evidence first, then decides **APPROVE**, **REQUEST EVIDENCE**, or **DECLINE** with cited reasons, writes a customer-safe explanation in Indonesian and English, and records every decision in an append-only, hash-chained ledger the seller can show the customer.

## Why

Small sellers lose money two ways: approving claims with no evidence, and refusing valid claims with no explanation, which destroys trust. Refusal Ledger makes the middle path the default. If evidence is missing, it asks for the specific missing item and makes no decision yet. If it declines, it cites the policy reason and offers a review path with additional evidence.

## How it decides

- Deterministic rules, policy-v1: 7-day refund window, required evidence per claim type (damaged, wrong-item, not-received, change-of-mind).
- The customer message is data only. Prompt-injection patterns in it are flagged and ignored; they never change the decision. This is covered by tests in both directions (injection on a DECLINE case and on an APPROVE case).
- Malformed or unsafe case data never approves. It returns REQUEST EVIDENCE for human review.
- An LLM is never the sole decider. The decision path is plain, testable code (`engine.js`).

## Ledger

Every decision is appended to a local ledger where each entry carries a SHA-256 hash of its contents chained to the previous entry's hash. Editing an old entry breaks the chain, so the history a seller shows a customer is tamper-evident.

## Run

```sh
npm run serve
```

Then open http://localhost:8080. Mobile-first PWA, works offline after first load. No build step, no dependencies, no account, no server: decisions and history stay on the device.

## Test

```sh
npm test
```

Node's built-in test runner, no dependencies. 48 tests. Coverage includes the three demo fixtures (approve, request evidence, decline), a golden decision suite, prompt-injection defense, invalid-data handling, and hash-chain determinism and tamper detection.

## Demo fixtures

Four one-tap cases in the UI: complete evidence, missing evidence, past the policy window, and a prompt-injection attempt that is flagged while the decision stays DECLINE.

## Built with Fireworks Nexus

Built during the Fireworks Ultra-fast Buildathon build window (14 to 20 Dec 2026) using Codex routed through Fireworks Nexus (Nexus Auto, open weights). Nexus was used for code review and adversarial test expansion against the decision engine; the review findings and the fixes they drove are in `REVIEW.md` and the test suite. An earlier attempt to use OpenCode through Nexus did not run headless on our build machine, so we switched harness to Codex and kept Nexus as the model route.

## Limits, stated plainly

- Single-device, localStorage ledger. There is no sync, account system, or marketplace integration yet.
- Policy-v1 is one fixed policy (7-day window). Real sellers need configurable windows and evidence rules.
- Evidence is declared by checkbox, not verified from the photo itself. The system checks completeness and consistency, not image authenticity.
- Confidence values are rule-based labels, not calibrated probabilities.
