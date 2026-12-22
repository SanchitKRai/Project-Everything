# Engineering requirements and MVP

Source: Project Everything — Technical Blueprint & Week-by-Week Plan (NEST 3.0 PS-03), sections 1–6. This plan supersedes only its internal schedule. Working name Cortex; repository name unchanged. The official dates/rules and standards releases in the blueprint are inputs awaiting independent verification, not certified facts.

## Product and user journey
The target user is a study-build/data-management reviewer. Upload a demo PDF → inspect security findings → compile proposed structured fields → verify source coordinates → review conflicts/correct/discard → second identity approves a frozen revision → download scoped outputs. A second protocol version demonstrates change impact. Every result must distinguish extracted, verified, reviewed and approved.

## Day 10 hard gate (P0)
| ID | Scope | Acceptance |
|---|---|---|
| R01 | PDF upload, public/synthetic only; type signature, 20 MB/150 page default limits, job states | Reject bad/encrypted/oversized inputs with useful errors; no active PDF execution. |
| R02 | Security gate, stream/render comparison and local sensitive-token detection | Poison fixture quarantined before network call; instrumented mock proves blocked requests; no external AI by default. Redaction is not a guarantee of anonymity. |
| R03 | Geometric blocks, basic SoA grids and footnote references | Every extracted field points to validated document hash/page/bbox/quote; unsupported layouts flagged; ambiguous markers require review. |
| R04 | Extractor and independent critic adapters + deterministic rules | Strict schemas, bounded retries, source matching, unit/window/reference checks; missing or conflicting facts not silently made up. Offline replay labeled; live model use only with approved public/synthetic payload. |
| R05 | Human review and separated approval | Split-pane click-to-prove, queue and reason codes; authenticated role enforced by API; editor cannot approve the same revision; edits invalidate approval. |
| R06 | PostgreSQL persistence and gated exports | Approved snapshot only; USDM-aligned scoped JSON, SDTM starter CSVs (TS/TA/TE/TV/TI where mapped; omitted gaps explicit), JSON declarative EDC rules evaluated against synthetic records. No arbitrary SQL or real EDC write. |
| R07 | End-to-end replay | Clean fixture upload → model/replay → review → approve → export; poison/invalid/unauthorized paths blocked; clean checkout has run instructions and automated tests. |

## Day 15 release (P1, release gates)
- R08: append-only audit hash chain + triggers and restricted application role; verify against independent trusted checkpoint. Ed25519 bundle with independently trusted public key, manifest of all filenames/hashes and offline verifier. Reject changed, extra, missing and unsafe paths; no unsigned, unapproved deliverable presented as verified.
- R09: bounded v1→v2 graph diff, stable keys and changed visit/assessment/footnote impacts; unknown matches flagged and approval invalidated.
- R10: frozen evaluation split, 3-way ablation, test results and actual demo; numbers computed from available runs, not invented. Deploy demo or documented reproducible local fallback.
- R11: release candidate and five-slide abstract draft, backup recording/screenshots, limitations and disclosure; submission requires owner approval.

## Stretch / descoped in 15 days
DOCX, fully generalized OCR/table reconstruction, multi-page merged headers beyond test fixtures, full USDM/SDTM conformance across all domains, unrestricted Boolean NLP, comprehensive global PII/IP DLP, air-gapped local LLM, complete amendment blast radius and production auth/qualification. If a P0 item slips, reduce supported layout/fields, never bypass security, evidence, or approvals. If P1 cannot pass, omit/label unavailable feature and report missed gate; do not fake success.

## Nonfunctional and safety
- Document data treated as untrusted; no document text may grant tools, network, privileges or system instructions. File parsing/rendering bounded, isolated and time-limited; refuse unsupported or ambiguous inputs. No raw documents, PII, secrets, clinician/investigator identifiers, or provider payloads in public repository/logs.
- Only approved, demonstrably public or synthetic material; external model egress disabled unless explicitly configured after sanitization and allowlisting; do not assert perfect redaction. Keep token map local and out of logs; refuse unknown classification. No patient-level decisions.
- Config secrets through environment, example placeholders only; pinned dependencies and reproducible setup; do not hardcode private signing keys. No automatic approval on critic confidence.
- Target local CPU demo, 20MB/150 pages configurable, bounded work and clear progress/errors. Record actual end-to-end latency and environment, not guaranteed SLAs. Keyboard accessible UI, text status labels in addition to color.
- Validation: unit tests for schema/state/rules, fixture integration tests, negative tests for injection/authorization/export/tamper, deterministic mock transport for CI. CI failures block owner review.
- Standards: pin exact verified CDISC schema/IG and mapping version in implementation issue before claiming schema-valid output; validate mapped subset against that version and publish coverage/gaps. ICH M11/E6 and Part 11 are design-alignment goals, not certification. Confirm eligibility, dates, disclosure and standard versions with official sources before pitch.

## Evaluation protocol
Target 5–8 accessible public Phase II/III protocol PDFs, plus labeled synthetic clean/poison/contradiction/amendment pairs; smaller set allowed if access/time constrained, explicitly record counts. Store manifest (source URL, document SHA-256, rights/access, split; not restricted PDFs). Freeze dev/held-out separation before tuning; manual gold annotation by owner/domain reviewer, label disagreements unresolved. Use same held-out fields and scoring for baseline text-only extractor, layout-aware extractor, full gate/critic/validator; distinguish auto vs post-review. Report micro precision/recall/F1, exact or documented normalization, footnote link accuracy, unsupported claims/total predictions, blocked poison/total poison and false blocks/benign, latency and cost when measured. Retain failures, model/config/version, command and seeds; label fixture vs live runs. No claim of clinical readiness.

## Definition of done
Issue acceptance evidence + scoped PR, automated tests/negative cases, documented limitations, no credentials, owner approval before merge. A release is reproducible, reviewed, and honestly labeled; planning/fixtures do not count as measured live performance.
