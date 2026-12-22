# Foundation health API contract (F01)

The application has only two backend endpoints plus OpenAPI documentation. The frontend calls its server-only status route; no protocol data endpoints are implemented. This health contract is stable until reviewed; F02 freezes the studies/evidence IR separately.

| Method | Path | Status | Response |
|---|---|---|---|
| GET | /healthz | 200 | {"status":"ok","service":"cortex-api","mode":"foundation","model_egress":"disabled"} |
| GET | /readyz | 200 | {"status":"ready","database":"up"} |
| GET | /readyz | 503 | {"status":"not_ready","database":"down"} or {"status":"not_ready","database":"not_configured"} |
| GET | /api/system (Next.js) | 200 | {"api":"up" or "down","database":"up" or "down" or "unknown"} |

Readiness uses a bounded PostgreSQL SELECT 1 connection/statement, and never returns database credentials/errors. Frontend's status proxy uses server-only CORTEX_API_URL and fixed paths. It reports unknown DB status if API cannot be reached, not success. Environment is local-only; the initial PostgreSQL role owns the disposable demo DB. F08 must implement least-privilege audit separation. No clinical upload, authentication, migrations/study schema, or external model integration at this stage.
