# Contributing

GitHub is the source of truth. Read [AGENTS.md](AGENTS.md) and [roadmap](docs/ROADMAP.md). The repository is public: only publish authorized project artifacts, public/synthetic fixtures and sanitized outputs. No credentials, private source protocols, patient data, or restricted standards files. Do not change repository access or license without owner approval.

## Workflow
- Start from an issue; agree acceptance criteria/dependencies and scope with technical lead.
- Branch from approved main: `feat/f03-security-gate`, `fix/f06-stale-review`, etc. No direct main commits. Avoid overlapping paths; keep changes focused and rebase/merge only your own branch with lead coordination; never rewrite shared history.
- Conventional commits describe real progress (feat, fix, test, docs, chore). No artificial commits, backdating or fake benchmark data. Keep commit history visible; owner chooses merge strategy.
- PR body links issue (e.g. Closes #3), describes change, test commands with actual result, screenshots if useful, security/privacy effects, limitations, and AI assistance. Request owner review; merge only with explicit owner approval and passing required checks. Foundation PR is documentation only; application CI follows F01.
- Review checklist: acceptance satisfied; code/readability; evidence links; correctness/negative tests; permissions/revision behavior; dependency/licenses; no secrets; docs updated; reproducibility. Any unrun test clearly noted.
- No regulated deployment or actual patient decision. If a security issue is found, do not publish exploitable sensitive data; notify owner privately and create sanitized tracking item.

## Setup (planned)
Day 2 introduces runnable backend/frontend and Compose + lockfiles; until then no installation claims. Planned checks: pytest, backend lint/type checks, frontend lint/type/build, integration smoke with deterministic fixtures; exact commands pinned by F01. Use separate env for local provider keys and demo accounts, no public logs.
