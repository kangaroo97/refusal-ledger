# Deploy plan (EXECUTED 2026-12-17)

Status: executed 2026-12-17 after Mr. Rush explicit approval. Public repo https://github.com/kangaroo97/refusal-ledger, live https://kangaroo97.github.io/refusal-ledger/ verified HTTP 200, Pages build status built. Zero spend: GitHub Pages on a public repo is free.

## What is ready

- Static site at repo root: index.html, app.js, app-helpers.js, engine.js, styles.css, manifest.webmanifest, sw.js.
- All asset paths are relative, so it works under a project subpath (https://kangaroo97.github.io/<repo>/).
- No build step, no dependencies, no secrets in repo (verify with a grep before push).
- gh CLI is logged in as kangaroo97 with repo scope.

## Steps after approval

1. Final secret sweep: grep repo for key/token/password patterns, confirm clean.
2. Create public repo and push:
   gh repo create kangaroo97/refusal-ledger --public --source=. --remote=origin --push
   (Repo name to confirm with Mr. Rush; alternative: fireworks-refusal-ledger.)
3. Enable GitHub Pages from main branch root:
   gh api repos/kangaroo97/refusal-ledger/pages -X POST -f 'source[branch]=main' -f 'source[path]=/'
   If the API shape fails, enable in repo Settings > Pages > Deploy from branch > main / (root).
4. Wait for Pages build, then verify live: open https://kangaroo97.github.io/refusal-ledger/ on phone size, run all four fixtures, confirm ledger entries chain, confirm no console errors.
5. Record the live URL and public commit hash in the submission package. Only then report hashes as public; until push, all hashes are DRAFT (local).

## Rollback

Disable Pages in Settings, or delete the repo. Nothing else depends on it.
