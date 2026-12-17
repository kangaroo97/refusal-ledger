# Nexus evidence note (submission support, keep private copy redacted)

Project: Refusal Ledger, Fireworks Ultra-fast Buildathon, Indie track, solo.
Build window: 14 to 20 Dec 2026. Internal submit target: 21 Dec 2026 12:00 WIB.

## How Nexus was used

- Harness: Codex CLI routed through Fireworks Nexus (`nexus codex on`, provider Fireworks, model auto, Nexus Auto open weights).
- Nexus account: kangaroo69. Contact email is in the submission form, not repeated here.
- OpenCode through Nexus was tried first and did not run headless on the build VM (hung during local server/session startup, before any model request). We switched harness to Codex and kept Nexus as the model route. This is stated honestly in the README.

## Dated usage

- 2026-12-17: Codex via Nexus expanded the golden decision test suite for the decision engine. Model reported by Nexus usage: deepseek-v4p1-flash-1214-ultrafast, 9 calls, 39,657 tokens total that day.
- 2026-12-17: Nexus Auto review of engine.js (model glm-5p3, see REVIEW.md) found real holes: past-window approval fall-through, unknown claim type approval, weak fallback hash, non-canonical hashing. Fixes and regression tests followed from that review.
- 2026-12-17 evening: Codex via Nexus adversarial hardening pass. Nexus Auto routed to glm-5p3. Session usage reported by `nexus codex usage`: 16 requests, 59,675 input plus output tokens excluding cache reads, meter value $0.2049 during the free Pro period (not a charge; billing history showed $0.00). Result: 23 adversarial tests added, 48 tests passing, fail-closed validation, XSS escaping, canonical SHA-256 hashing, ledger tamper verification.

## Evidence still to capture before submission

- Private redacted Nexus dashboard screenshot: models used, usage/spend during build window, estimated savings.
- Short note in submission connecting Nexus activity to this project (this file is the draft source).
- Demo video segment showing a specific Nexus use (for example the review findings in REVIEW.md and the tests they produced), with human-voice narration.

## Rules respected

- No Fireworks Platform credits bought, no payment method added to the Platform account.
- Nexus Pro free period only; subscription cancelled same session, no renewal charge.
- No API keys in repo, README, screenshots, or chat.
