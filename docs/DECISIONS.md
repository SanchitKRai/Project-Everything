# Architectural decisions (proposed)

| ADR | Decision | Rationale / tradeoff |
|---|---|---|
| 001 | Cortex product working name; retain Project-Everything repo | Avoid history churn; owner can change branding later. |
| 002 | 15 calendar days (IST); day 10 MVP, day 15 release | Compress original 5-week internal plan; no change to official event timeline. |
| 003 | Modular monolith + Next.js + PostgreSQL | Shared contracts and simpler deploy; no microservices. |
| 004 | PDF-only first and narrow evidence IR | DOCX/generalized layout deferred; never misrepresent coverage. |
| 005 | Egress opt-in, synthetic/public documents only | Minimizes sensitive exposure; offline replay explicitly visible; no local-model requirement in MVP. |
| 006 | Independent critique + deterministic validation + human approval | Model agreement is insufficient; error states explicit. |
| 007 | Server-side version-bound four-eyes and export gating | Review UI alone is insufficient; two distinct authenticated demo accounts, not actual clinical signatories. |
| 008 | Scoped standards-aligned exports, no production endorsement | Verify versions/schema/rights and report coverage before final claim. |
| 009 | Ledger + externally anchored checksum and Ed25519 | Tamper-evident not absolute immutability; trusted keys/checkpoints needed. |
| 010 | Frozen labeled evaluation and unmodified held-out split | Avoid cherry-picking; disclose actual sample size and run modes. |

Changes: add a dated ADR with context, alternatives, impact and approval; never silently rewrite a shared contract. All decisions here await owner review of foundation PR.
