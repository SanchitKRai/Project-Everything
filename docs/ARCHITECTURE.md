# Architecture — proposed v0.1 contract

A modular monolith, not distributed services. Next.js 15/TypeScript/Tailwind UI calls FastAPI/Python 3.11+/Pydantic v2; PostgreSQL backs jobs, revisions and ledger; pdfplumber and RapidOCR for local parsing/render comparison; two model-family adapters through OpenRouter only when explicitly enabled. Docker Compose local first; hosting target Vercel + backend/DB provider after local smoke. Verify supported dependency versions at scaffold time.

```mermaid
flowchart TD
    U[Browser: upload or demo fixture] --> I[FastAPI bounded ingest]
    I --> S[1 Security gate and local sanitizer]
    S -->|quarantine| Q[Blocked job and review reason]
    S -->|allowed| P[2 Layout and footnote graph]
    P --> E[3 Extractor adapter]
    E --> C[Independent critic and deterministic validators]
    C --> W[4 Evidence-linked review workbench]
    W -->|approved revision only| A[5 Artifact generation and amendment diff]
    A --> T[6 Trust bundle signing and verification]
    W --> L[(PostgreSQL revision and audit)]
    S --> L
    T --> L
```
Approval is a server-side precondition of generation, not a cosmetic stage after export. Diff can run on drafts but cannot approve them.

## Proposed repository boundaries
```text
backend/app/{api,schemas,security,parser,compiler,validators,review,exporters,audit,amendments}/
backend/tests/
frontend/{app,components,lib}/
datasets/{manifest,synthetic,gold}/
benchmarks/
docs/
.github/workflows/
```
Paths are planned, not existing application modules. Backend owns Pydantic contracts and OpenAPI; frontend generates/consumes types (no divergent handwritten model). Tests live with implementation; no secret or raw private data in Git.

## IR (internal, not USDM itself)
Freeze schema version 0.1 at F02. Immutable IDs derived from study/version and stable normalized entity key, with collision/ambiguity surfaced. UUID job/document IDs; version UUID + revision integer; stable semantic keys separate from version-specific ID. JSON encoding UTF-8; timestamps UTC ISO8601; numeric value + explicit units, nullable unknown. Reject unknown enums and incorrect types, preserve raw text locally.
| Object | Required fields and rules |
|---|---|
| Document | id, sha256, filename (sanitized), page_count, upload_kind (public/synthetic), security_status |
| Evidence | id, document_id, document_sha256, page (1-based), bbox [x0,y0,x1,y1], quote, block_id; top-left origin in PDF points, rotated page normalized, positive rectangle within page width/height; spans validated against local source; quote redacted for egress |
| Field | id, semantic_key, kind (study/arm/visit/activity/eligibility/footnote/edit_check), value, unit?, evidence_ids[], state, flags[], revision; missing/unknown value explicit, never fabricated |
| Visit/activity | stable key, visit reference, day/window with units, activity/condition references; validate cross refs |
| Footnote | marker, linked cell ids, type (POPULATION_CONDITIONAL/TIMING_CONSTRAINT/TRIGGER_CONDITIONAL/UNRESOLVED), text and evidence; unresolved => amber |
| Eligibility AST | AND/OR/NOT or predicate (field, operator, value, unit); explicit UNKNOWN for unsupported clauses; no evaluation on real patients |
| ReviewDecision | field_id, revision, actor_id from auth, action, reason, prior/new value hash, timestamp |
| Approval | study/version/revision, editor_ids, approver_id, snapshot_sha256, timestamp; cannot self-approve; state transitions server validated |
| AuditEvent | seq, event_id, actor, action, entity/revision, timestamp, sanitized payload hash, prev_hash, hash |
| ExportManifest | schema version, study/version/revision, snapshot/audit checkpoint hash, artifact relative path/hash/size entries, key_id, signature separate |
No model-generated bbox accepted without matching local blocks: models propose span/block references; backend resolves coordinates.

## State and API contract (proposed; lock in F02)
Job: RECEIVED → SECURITY_CHECK → PARSED → COMPILING → REVIEW_REQUIRED → APPROVED → EXPORTED. QUARANTINED or FAILED are terminal for that run; retry creates a new job/version. Fields: PROPOSED → GREEN (verified evidence and rules), AMBER (disagreement/ambiguity), RED (quarantine/invalid). Review may resolve with reason/new evidence or discard explicitly; only included resolved fields export. All included GREEN fields still require revision-level human signoff. On correction increment revision, invalidate approval, rerun checks. Red unresolved, missing required fields, failed security check, or invalid approval block export. Use optimistic concurrency; stale revision returns 409.

| Method/path | Purpose |
|---|---|
| GET /healthz | liveness/readiness with no secrets |
| POST /api/v1/documents | multipart PDF + public/synthetic declaration; 202 job_id |
| GET /api/v1/jobs/{id} | status, stage, safe errors |
| GET /api/v1/studies/{id}/versions/{v} | IR fields, flags, revision |
| GET /api/v1/documents/{id}/pages/{page} | authorized inert rendered page + geometry |
| POST /api/v1/studies/{id}/versions/{v}/review | field, expected revision, decision, reason |
| POST /api/v1/studies/{id}/versions/{v}/approve | expected revision; authenticated approver different from editors |
| POST /api/v1/studies/{id}/versions/{v}/exports | approval-bound artifact generation |
| GET /api/v1/exports/{id} | authorized bundle / draft artifact with explicit status |
| POST /api/v1/studies/{id}/diff | two versions; graph impact |
| GET /api/v1/studies/{id}/audit | authorized events + chain verification state |
Use JSON error {code,message,request_id} without content/stack leakage; 400 malformed, 401 unauthenticated, 403 forbidden, 409 state/revision conflict, 413 limits, 422 invalid contract. Long operations return 202 IDs and poll; no job success on failure. MVP demo accounts seeded distinctly, passwords via environment and server sessions; no client-supplied identity or roles; restrict study access.

## Trust boundaries and failure handling
1. Browser → API: authorize and validate uploads, size/page/time limits, safe filenames; render to inert pages in isolated worker without network. No PDF JS, embedded files, external fetches or arbitrary paths. PDF rendering/stream/OCR discrepancies (including hidden text, metadata, unusual Unicode) become findings; false positives are possible. Fail closed where confidence insufficient.
2. Local → external model: default disabled; classify allowlisted demo documents, sanitize tokens locally, block unknown sensitive classification and quarantine mismatch; send only minimal approved redacted blocks. Treat both model outputs as untrusted data, strict output schema, no tools or execution; distinct critic model family, bounded timeout and retries, record model ids and run mode; offline fixture adapter clearly labeled. No confidential source/PII egress claim.
3. Storage: private source bytes and token map separate from derived IR; no raw source logs; PostgreSQL migrations and transactional revision/approval writes; demo retention/reset documented. Audit hash uses canonical serialized event + previous hash, sequence serialized per chain via transaction lock; app cannot update/delete audit rows. Privileged DB owner can rewrite chain; compare with independently trusted checkpoint, not absolute immutability.
4. Export: stable sorted paths, canonical manifest, SHA-256 of bytes and Ed25519 signature; verify supplied trusted public key out of band, exact file set and no traversal/symlinks, then signature and digests; never trust embedded key alone. Key held outside repo; unapproved snapshot cannot enter generator. Draft Day 10 exports labeled unsigned until Day 11.
5. Standards boundary: map internal reviewed IR into scoped USDM/SDTM/EDC artifacts, version mapping + coverage report; schema validation and missing required fields explicit, no claim of full compliance. EDC rules declarative operators only; no executable code from model.
6. Amendments: stable semantic keys, compare normalized values/evidence separately, dependency edges visit→activity→check and footnote→activity/check. Traverse changed nodes, distinguish content vs evidence-only changes; ambiguous matching review required.

## Verification strategy
Unit: bbox conversion, schema/IDs, footnote links, AST, validators, review transitions, authorization, manifest canonicalization. Integration: clean/poison PDF, egress mock, database revision, approval gate, tampered bundle; end-to-end browser smoke. Benchmark using frozen manifest; report actual numbers and failures. Contract changes require lead review and both consumers updated in same PR.
