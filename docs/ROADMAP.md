# Development Roadmap

> **Document Status:** Commit 3 — Planned Milestones. Phases are sequential engineering milestones; only items marked **Completed** exist in the repository today.

```mermaid
flowchart LR
    P1["Phase 1: Foundation"] --> P2["Phase 2: PII Detection"]
    P2 --> P3["Phase 3: Redaction Engine"]
    P3 --> P4["Phase 4: Privacy Gateway"]
    P4 --> P5["Phase 5: Security & Auth"]
    P5 --> P6["Phase 6: Evaluation"]
    P6 --> P7["Phase 7: Deployment"]
```

## Phase 1 — Foundation *(In Progress: Commits 1–3 Completed)*

- [x] Repository setup, `.gitignore`, `LICENSE`, and environment template (`backend/.env.example`) — *Commit 1*
- [x] Backend foundation with FastAPI, Uvicorn, Pydantic, python-dotenv, Pytest, HTTPX, and `GET /` / `GET /health` — *Commit 1*
- [x] Frontend foundation with React, TypeScript, Vite, Tailwind CSS, Lucide React, and responsive landing page — *Commit 2*
- [x] Initial project documentation (`README.md`, `PROJECT_OVERVIEW.md`, `ARCHITECTURE.md`, `ROADMAP.md`, `SECURITY.md`, `EVALUATION.md`) — *Commit 3*

## Phase 2 — Core PII Detection *(Planned)*

- [ ] Integrate Microsoft Presidio and spaCy into `backend/app/detection/`.
- [ ] Implement custom Indian PII recognizers (Aadhaar, PAN, Indian phone numbers, email, UPI IDs, bank account numbers, IFSC codes, personal addresses).
- [ ] Implement regex-based detection alongside format/checksum validation and contextual cues to reduce false positives.
- [ ] Expose structured detection API endpoint(s) with Pydantic schemas.
- [ ] Write unit and API tests using Pytest and HTTPX.

## Phase 3 — Redaction Engine *(Planned)*

- [ ] Implement full redaction (`[CATEGORY_REDACTED]`).
- [ ] Implement partial masking strategies (preserving configurable minimal suffixes where appropriate).
- [ ] Implement category-based redaction and placeholder replacement.
- [ ] Build configurable policy engine (block, redact, mask, warn, allow).
- [ ] Add PostgreSQL models and Alembic migrations for policies (or interim config layer before DB setup).
- [ ] Add comprehensive overlap-resolution and edge-case tests.

## Phase 4 — Privacy Gateway *(Planned)*

- [ ] Build end-to-end request processing pipeline (`Input → Detection → Risk → Policy → Redaction → Review → Output`).
- [ ] Implement fail-closed error handling when any protection stage fails.
- [ ] Build interactive frontend user review workflow to inspect and approve sanitized text before forwarding.
- [ ] Implement mock external AI provider in `backend/app/providers/`.
- [ ] Enable safe forwarding of sanitized prompts only after policy enforcement and approval.

## Phase 5 — Security and Authentication *(Planned)*

- [ ] Implement user authentication with JWT tokens.
- [ ] Hash passwords using Argon2id.
- [ ] Add role-based / resource-level authorization.
- [ ] Implement API key management (hashed at rest, scoped, revocable).
- [ ] Implement PII-free structured audit logging in PostgreSQL.
- [ ] Add environment-based secrets validation, CORS configuration, and security header checks.

## Phase 6 — Evaluation and Optimization *(Planned)*

- [ ] Construct synthetic benchmark dataset using **only fabricated identifiers** (English, Hinglish, Tanglish, mixed/informal text).
- [ ] Implement evaluation scripts measuring precision, recall, F1-score, false-positive rate, and false-negative rate.
- [ ] Conduct systematic false-positive and false-negative error analysis.
- [ ] Run latency and throughput performance tests.
- [ ] Perform outbound leakage tests verifying raw sensitive spans do not escape the gateway.
- [ ] Evaluate optional transformer-based models if needed for recall/context improvements.

## Phase 7 — Deployment *(Planned)*

- [ ] Create Dockerfiles for backend and frontend plus local `docker-compose` configuration.
- [ ] Configure GitHub Actions CI/CD (linting, type-checking, Pytest, Vitest, Playwright, Docker build).
- [ ] Prepare cloud deployment configuration with managed PostgreSQL and secret injection.
- [ ] Finalize operational and user-facing documentation.

## Progress Snapshot

| Phase | Focus | Status |
|-------|-------|--------|
| **Phase 1** | Foundation | Commits 1–3 complete |
| **Phase 2** | Core PII Detection | Planned |
| **Phase 3** | Redaction Engine | Planned |
| **Phase 4** | Privacy Gateway | Planned |
| **Phase 5** | Security & Authentication | Planned |
| **Phase 6** | Evaluation & Optimization | Planned |
| **Phase 7** | Deployment | Planned |
