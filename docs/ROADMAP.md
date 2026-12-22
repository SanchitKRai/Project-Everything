# 15-day execution roadmap (IST)

Day 1 = Dec 22, 2026; Day 10 = Dec 31; Day 15 = Jan 5, 2027 (inclusive calendar dates). This replaces the internal five-week development plan. Hackathon event dates and submission rules remain separate; owner verifies official schedule/eligibility and AI tool policy before submission.

## Milestones
- [M1 — Day 10 integrated MVP](https://github.com/SanchitKRai/Project-Everything/milestone/1) — Dec 31, 2026.
- [M2 — Day 15 hackathon release](https://github.com/SanchitKRai/Project-Everything/milestone/2) — Jan 5, 2027.

## Daily execution plan
Workstreams: Lead (technical lead + owner), B (backend/parser), AI (compiler/verification), S (security/trust), UI (frontend), QA (evaluation). These are task roles, not human accounts or active agents. Limit parallel work to independent file paths after shared contract freeze.

| Day | Date | Work packages and primary role | Exit criterion |
|---|---|---|---|
| 1 | Dec 22 | F01 Lead: Phase 0 scope, repo plan, requirements, issue tracker/PR. Owner reviews. | Foundation PR ready; no application work merged before approval. |
| 2 | Dec 23 | F01 B/UI: scaffolds, Compose, CI; F02 B/QA: schema, seed fixture, dataset manifest. | Fresh checkout starts health/UI/DB; versioned IR contract documented; held-out list frozen or exclusions recorded. |
| 3 | Dec 24 | F03 S/B: bounded upload, secure local render, quarantine states, egress mock. | File checks and poison/benign cases run; blocked job cannot call model. |
| 4 | Dec 25 | F03 S: tokenization/discrepancy tests; F04 B: layout blocks/cells and bbox. | Security negative tests pass; correct source visualization geometry on fixture. |
| 5 | Dec 26 | F04 B: typed marker/footnote graph; F05 AI: structured extractor adapter; QA gold. | First PDF yields source-linked proposed SoA/eligibility fields; unresolved markers visible. |
| 6 | Dec 27 | F05 AI: critic and deterministic validators; F06 UI: upload/status and split workbench shell. | Fabricated evidence and conflicts flagged; UI renders real contract/fixture data. |
| 7 | Dec 28 | F05 AI: AST/window/unit/reference checks; F06 B/UI: review state and queue. | Correct/resolve/discard with audit reason; error/empty states accessible; replay mode labeled. |
| 8 | Dec 29 | F06 S/UI/B: authorization, second identity and revision-bound approval; integration. | Click-to-prove on real fixture; self-approval and stale revisions rejected. |
| 9 | Dec 30 | F07 B: mapping, JSON/CSV/rule outputs, approval precondition; QA smoke. | Reviewed snapshot produces schema-checked scoped artifacts with missing mappings explicit; outputs labeled unsigned pending F08. |
| 10 | Dec 31 | F07 Lead/QA: database/UI/API integrated run, documentation, bug fixes. | M1: clean end-to-end public/synthetic demo and blocking negative tests; actual smoke evidence in PR. |
| 11 | Jan 1 | F08 S/B: append-only ledger, checkpoint/verify, Ed25519 bundle and verifier. | App role update/delete rejected; modified file, wrong key, invalid manifest rejected. |
| 12 | Jan 2 | F09 AI/B/UI: v1→v2 semantic diff and dependency display. | Synthetic amendment yields expected changes/impact, unresolved match flagged, affected approvals invalidated. |
| 13 | Jan 3 | F10 QA: locked-set ablation, adversarial regressions, actual metrics; feature freeze after runs. | Reproducible measured tables with denominators/failures/limitations and raw sanitized artifacts; no fake metrics. |
| 14 | Jan 4 | F11 UI/Lead: deploy demo or Compose fallback, UX/accessibility fixes, rehearse. | Fresh checkout and release smoke pass; backup recording and known limitations. |
| 15 | Jan 5 | F12 Lead/owner: release candidate evidence, 5-slide abstract draft, judge Q&A. | M2: owner-reviewed release candidate with tested demo, real results, disclosure, limitations. No submission without approval. |

## Work package tracker
- [F01 — Foundation review and engineering baseline](https://github.com/SanchitKRai/Project-Everything/issues/1) · Day 1–2 · Lead / backend · depends on None.
- [F02 — Freeze golden fixtures and contract schema](https://github.com/SanchitKRai/Project-Everything/issues/2) · Day 2 · Evaluation / backend · depends on F01.
- [F03 — Implement bounded PDF ingestion and security gate](https://github.com/SanchitKRai/Project-Everything/issues/3) · Days 3–4 · Security · depends on F01,F02.
- [F04 — Parse layout, SoA grid and typed footnotes](https://github.com/SanchitKRai/Project-Everything/issues/4) · Days 4–5 · Backend/parser · depends on F02,F03.
- [F05 — Implement semantic extraction, critic and deterministic validation](https://github.com/SanchitKRai/Project-Everything/issues/5) · Days 5–7 · AI/verification · depends on F02,F03,F04.
- [F06 — Build evidence review workbench and state machine](https://github.com/SanchitKRai/Project-Everything/issues/6) · Days 6–8 · Frontend/backend · depends on F01,F02,F04,F05.
- [F07 — Generate scoped artifacts and integrate Day 10 MVP](https://github.com/SanchitKRai/Project-Everything/issues/7) · Days 9–10 · Backend/integration · depends on F03,F04,F05,F06.
- [F08 — Harden audit chain and signed trust bundle](https://github.com/SanchitKRai/Project-Everything/issues/8) · Day 11 · Security/backend · depends on F06,F07.
- [F09 — Implement scoped semantic amendment impact graph](https://github.com/SanchitKRai/Project-Everything/issues/9) · Day 12 · AI/backend/frontend · depends on F02,F07.
- [F10 — Run three-way evaluation and adversarial test suite](https://github.com/SanchitKRai/Project-Everything/issues/10) · Day 13 · Evaluation · depends on F03,F04,F05,F07,F08,F09.
- [F11 — Deploy and rehearse release candidate](https://github.com/SanchitKRai/Project-Everything/issues/11) · Day 14 · Lead/frontend · depends on F07,F08,F09,F10.
- [F12 — Publish hackathon-ready evidence package](https://github.com/SanchitKRai/Project-Everything/issues/12) · Day 15 · Lead / Sanchit · depends on F10,F11.

## Critical path and integration
F01/F02 → F03 → F04 → F05 → F06 → F07; F06 UI can start after contract freeze using labeled fixture data. F08/F09 follow F07; F10 builds harness early but final run after features; F11/F12 follow evaluation. Use a small branch/PR per issue and integrate continuously after approval, not on Day 10. At each day's close, report actual tests, commits, blockers, next owner and changed estimate in issue/PROGRESS.md. Never manufacture commit timestamps or volume.

## Scope control and contingency
- If behind by Day 5, scope to one known table style, one eligible public PDF and synthetic fixtures; flag unsupported fields.
- If external model/key unavailable, use marked deterministic fixture replay; do not claim live model success; record limitation and keep adapter tests.
- If Day 10 risk, prioritize security/evidence/review/export vertical slice; defer breadth, never bypass gate.
- By Day 13 stop new features; fix release-blocking bugs, document missing metrics and features. If hosting fails, release local Compose and recorded demo; do not claim hosted availability.
- Owner approves each merge and changes to scope/deadline, and confirms external hackathon submission. Actual calendar dates may be adjusted only by owner, preserving the 15-day target.

## Planned Stage 1 evidence
Five slides: (1) problem and supported pain points, (2) six-stage architecture, (3) security controls and limits, (4) click-to-prove screenshot + actual ablation/security table, (5) roadmap/remaining stage-2 objectives. Use verified official dates and standards references, no invented regulatory or quantitative claims. Owner checks participation/AI rules, mentor and submission dates separately.
