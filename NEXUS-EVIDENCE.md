# Nexus evidence note (submission support, keep private copy redacted)

Project: Refusal Ledger, Fireworks Ultra-fast Buildathon, Indie track, solo.
Build window: 14 to 20 Dec 2026. Official deadline: 21 Dec 2026 11:59 WIB. Internal submit target: 20 Dec 2026 night, earlier if the final report is ready.

## How Nexus was used

- Harness: Codex CLI routed through Fireworks Nexus (`nexus codex on`, provider Fireworks, model auto, Nexus Auto open weights).
- Nexus account: kangaroo69. Contact email is in the submission form, not repeated here.
- OpenCode through Nexus was tried first and did not run headless on the build VM (hung during local server/session startup, before any model request). We switched harness to Codex and kept Nexus as the model route. This is stated honestly in the README.

## Dated usage

- 2026-12-17: Codex via Nexus expanded the golden decision test suite for the decision engine. Model reported by Nexus usage: deepseek-v4p1-flash-1214-ultrafast, 9 calls, 39,657 tokens total that day.
- 2026-12-17: Nexus Auto review of engine.js (model glm-5p3, see REVIEW.md) found real holes: past-window approval fall-through, unknown claim type approval, weak fallback hash, non-canonical hashing. Fixes and regression tests followed from that review.
- 2026-12-17 evening: Codex via Nexus adversarial hardening pass. Nexus Auto routed to glm-5p3. Session usage reported by `nexus codex usage`: 16 requests, 59,675 input plus output tokens excluding cache reads, meter value $0.2049 during the free Pro period (not a charge; billing history showed $0.00). Result: 23 adversarial tests added, 48 tests passing, fail-closed validation, XSS escaping, canonical SHA-256 hashing, ledger tamper verification.

## Evidence status

- Demo video published 2026-12-18, human-voice narration, 1920x1080, 66 seconds: https://youtu.be/8t9LzCtxTSk . The closing segment names the specific Nexus use ("Built with Codex through Fireworks Nexus") over the 48-test result that the Nexus review and hardening produced.
- Test suite has since grown to 50 tests (seed-ledger determinism and tamper-copy verification added 2026-12-18). The video's "48 tests" line refers to the suite at recording time and remains accurate for that cut.
- Still to capture before submission: private redacted Nexus dashboard screenshot showing models used, usage/spend during the build window, and estimated savings. This is the one remaining evidence item.
- Submission note draft: Nexus Auto (open weights) routed through Codex was used for adversarial review and test expansion of the decision engine. Its review found approval fall-through holes (past-window and unknown claim type), weak fallback hashing, and non-canonical hashing; each finding became a fix plus a regression test. Dated usage and models are listed above.

## Rules respected

- No Fireworks Platform credits bought, no payment method added to the Platform account.
- Nexus Pro free period only; subscription cancelled same session, no renewal charge.
- No API keys in repo, README, screenshots, or chat.
