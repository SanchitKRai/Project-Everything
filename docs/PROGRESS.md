# Progress ledger

## Dec 22, 2026 — Phase 0
- Read technical blueprint and inspected original repository baseline (main initial commit d9b55365c9a491b8b226c0d971eff22d7bb33eab). Retained initial README mission and existing .gitignore.
- Proposed Cortex working name, scoped requirements, architecture/IR, API/state/approval boundaries, decisions, 15-day plan and contributor guidance.
- Created milestone M1 Dec 31, 2026 and M2 Jan 5, 2027; opened 12 planned issue work packages F01–F12. See ROADMAP.md.
- Foundation branch: chore/phase-0-foundation. Owner approved and merged PR #13 (merge commit 536ad6d). No clinical validation, deployment or benchmarks claimed.

Next: F01 scaffold and CI, then F02 freeze data contract/gold fixtures. Owner to verify hackathon eligibility, rules/AI disclosure, official dates, standards mapping sources, and decide demo hosting/AI provider budget. No API key needed for Phase 0.

## Daily entry template
Date / day:
- Issue(s), branch / PR:
- What changed (actual):
- Tests run / results or not run:
- Blockers / limitations:
- Next work and owner/agent:
- Gate status (not started / in progress / passed / missed):

## Dec 22, 2026 — Phase 1 / F01 implementation
- Branch: feat/f01-engineering-baseline; issue #1.
- FastAPI/Pydantic liveness and readiness, Next.js 15 status dashboard, PostgreSQL/Compose local stack, environment example, locked dependencies, CI and local run instructions.
- Actual checks in Python 3.12 / Node 24 workspace: 7 backend tests passed (one upstream Starlette TestClient deprecation warning), Ruff clean, pip check clean, Next.js typecheck and production build passed. Live API/UI smoke returned health 200, readiness 503 without database, frontend proxy reported API up/database down; after stopping API, it reported API down/database unknown.
- Docker and PostgreSQL executables unavailable locally; full container and real DB readiness smoke is defined in GitHub Actions, pending CI execution. No document ingestion or external model calls, no clinical validation or metrics. F01 remains open pending clean CI and owner review.
- Next: F02 provenance IR and fixture manifest after F01 approval; F03 security gate before exposing uploads.
