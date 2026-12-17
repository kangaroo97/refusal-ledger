# Nexus Auto review

Model: glm-5p3

## 5 Improvements

1. **`deliveryProofValid: false` + past window → falls through to APPROVE.** The window check should still apply (or be flagged), and `not-received` with no delivery proof has no explicit path — it silently hits the APPROVE branch. Add explicit handling for `!deliveryProofValid`.

2. **Unknown `claimType` → empty required list → APPROVE.** Validate claim type up front; unknown types should return `REQUEST EVIDENCE`/reject, not a confident 0.9 approval.

3. **No tamper-evident ledger write in the decision path.** `hashEntry` exists but `decide()` doesn't produce the entry or chain to the previous hash. Return a payload ready to hash (canonical JSON — note `JSON.stringify` key order isn't stable across inputs; sort keys).

4. **Fallback hash is weak (31-multiplier, no avalanche, 32-bit).** If SubtleCrypto is unavailable, use a real SHA-256 sync implementation or reject rather than recording a forgeable chain. Also `charCodeAt(0)` breaks surrogate pairs.

5. **`confidence` is hardcoded, and missing required-evidence list isn't validated against injection output.** Also: the DECLINE message references "delivery evidence" even when declining for change-of-mind — use decision-specific explanation reasons. Minor: injection regex `/override/i` will false-positive on legitimate text like "the courier override zone".

## 3 Edge Cases

1. **`evidence: {photo: false}`** — `c.evidence?.[e]` is `false`, correctly pushed to missing, but `evidence: {photo: "no"}` or truthy garbage passes. Enforce boolean/type validation.

2. **`daysSinceDelivery` missing/NaN/undefined** — `NaN > 7` is false → treated as in-window → APPROVE. Same for negative values or `null`.

3. **`not-received` with `deliveryProofValid: false` and all evidence present** — hits the final `else` → **APPROVE** with 0.9 confidence, which is the riskiest claim type approved with zero verification of delivery status.
