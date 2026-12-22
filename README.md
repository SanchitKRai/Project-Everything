# Project-Everything
A zero-trust clinical protocol compiler that transforms clinical trial protocols into structured, evidence-linked and human-verified study specifications.

## Cortex (working product name)

Cortex treats clinical protocols as source documents to validate, review and compile, rather than as instructions for a chatbot. NEST 3.0 PS-03 hackathon prototype; internal sprint December 22, 2026 – January 5, 2027 (IST).

**Status:** Phase 1 engineering foundation. API/service health only; clinical ingestion, compilation and benchmarks are not implemented.

- [Architecture](docs/ARCHITECTURE.md) — six-stage pipeline, trust boundaries and interfaces.
- [Requirements and MVP](docs/REQUIREMENTS.md) — scope, acceptance gates and limitations.
- [15-day roadmap](docs/ROADMAP.md) — dates, work packages and release gates.
- [Engineering decisions](docs/DECISIONS.md)
- [Agent instructions](AGENTS.md) and [contribution workflow](CONTRIBUTING.md).
- [Progress](docs/PROGRESS.md)

[Issues](https://github.com/SanchitKRai/Project-Everything/issues) · [Milestones](https://github.com/SanchitKRai/Project-Everything/milestones)

## Demo goal

Upload a licensed public or synthetic PDF, extract visits/activities/eligibility with page evidence, independently validate, resolve conflicts, approve a specific revision, then generate scoped study-build artifacts. By release, demonstrate an amendment diff and offline tamper verification.

This is a research/hackathon prototype, not validated clinical software or a claim of regulatory compliance. Do not upload patient data, confidential protocols or credentials. No clinical decisions or live EDC writes.

## Run the local engineering foundation

Prerequisites: Git, Docker Engine/Desktop with Compose v2 (or Python 3.12 and Node 22 for individual services). The Compose stack is local-only; it is not a hardened deployment.

```bash
git clone https://github.com/SanchitKRai/Project-Everything.git
cd Project-Everything
cp .env.example .env
# Edit .env; replace POSTGRES_PASSWORD with a locally generated URL-safe password.
docker compose up --build -d --wait
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp` if needed.
Open http://localhost:3000 for the status dashboard; http://localhost:8000/docs for the API contract. The API is healthy at `GET /healthz`; `GET /readyz` checks the database and returns HTTP 503 when unconfigured/unavailable. The frontend probes fixed internal endpoints via `GET /api/system`, reporting actual status. No upload/model endpoints are enabled. Stop with `docker compose down` (retains the local database volume).

### Develop without Docker

Backend (Linux/macOS; Windows activate via `.venv\Scripts\Activate.ps1`):
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-dev.lock
python -m pytest -q
python -m ruff check app tests
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```
A missing DATABASE_URL correctly gives readiness 503; provide a local PostgreSQL connection string as an environment variable to enable readiness. Python locks were resolved on Python 3.12/Linux; other platforms may require their platform-specific transitive dependencies.

Frontend (separate terminal):
```bash
cd frontend
npm ci
npm run typecheck
npm run dev
# Production validation: npm run build
```
CORTEX_API_URL defaults to http://127.0.0.1:8000 and is configurable server-side only. GitHub Actions validates backend, frontend and a Compose smoke test. See [progress](docs/PROGRESS.md) for actual test evidence and pending checks.

No credentials, real protocols or study data should be entered at this stage.
