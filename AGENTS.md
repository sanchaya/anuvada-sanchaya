# Anuvada Sanchaya — agent context

Kannada-first bilingual public registry of translations into and from Kannada. Follow README.md, existing Sanchaya branding and white responsive design. Preserve source-level provenance, separate external discoveries from verified records, and require reviewer verification before publication.

## Context map
- `index.html`, `assets/`: static discovery frontend and external source adapters.
- `scripts/`, `tests/`, `docs/`: deterministic validation, source smoke tests and architecture.
- `.github/workflows/frontend-pages.yml`: frontend verification and public-only Pages deployment.
- `.github/workflows/external-source-verification.yml`: offline adapter tests and separately scheduled network verification. Run `node --test tests/frontend.test.mjs` and `node --test tests/external-search.test.mjs` as applicable; preserve the deployment test gate.
- Keep UNESCO, Internet Archive and other public-source acquisition incremental, rights-aware and cached by source/checksum, not repeated AI tasks.

## Working rules (all projects)

- GitHub is the source of truth. Start from current default branch, check open PRs/issues and select a distinct workstream branch. Never force-push or overwrite concurrent edits. Use a separate worktree where available.
- Start with `AGENTS.md` and `sh scripts/dev-context.sh`; read only related docs, tests and source. Use `rg -l`, scoped `rg -n`, `git diff --stat`, and line ranges before whole files. Check GitHub job summaries and failed steps before full logs.
- Prefer RTK for supported, non-sensitive terminal reads when installed; use raw output for exact diffs, errors, validation and exit codes. Fall back to ordinary commands if unavailable.
- Prefer a fresh Graphify code-only graph for cross-module discovery when installed, then verify referenced paths against actual source. Never use semantic/remote extraction, external LLM proxies, or upload private data. See [development efficiency](docs/development-efficiency.md).
- Use deterministic scripts and existing GitHub Actions for repeatable validation, acquisition and release checks. Cache public dependencies and fetchable public datasets by lockfile/source version or checksum; never cache credentials, user data or live broker responses. Keep full errors available.
- Run targeted tests first, then required CI on the exact PR head/integration candidate; inspect conflicts and new changes before merging. Do not merge failed, missing or stale checks, or claim a release before verifying it. Small independent PRs; publish incremental releases through the project's existing release contract.
- Put current work, decisions, acceptance criteria, test status and blockers in the relevant GitHub issue/PR; use existing project documentation for durable decisions. Do not duplicate changing status in multiple files. Report actual SHAs, PRs, checks and blockers.
