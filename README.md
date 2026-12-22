# Project-Everything
A zero-trust clinical protocol compiler that transforms clinical trial protocols into structured, evidence-linked and human-verified study specifications.

## Cortex (working product name)

Cortex treats clinical protocols as source documents to validate, review and compile, rather than as instructions for a chatbot. NEST 3.0 PS-03 hackathon prototype; internal sprint December 22, 2026 – January 5, 2027 (IST).

**Status:** Phase 0 planning; no application or benchmark results have been implemented yet.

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
