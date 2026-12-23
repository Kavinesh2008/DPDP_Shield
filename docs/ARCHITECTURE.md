# System Architecture

> **Document Status:** Commit 3 — Architectural Blueprint. Clearly separates components **currently implemented** (Commits 1–2) from components **proposed** for future commits (Phases 2–7).

## 1. Implementation Status Summary

| Layer / Component | Path | Status |
|-------------------|------|--------|
| FastAPI App Skeleton (`GET /`, `GET /health`, `/docs`) | `backend/app/main.py` | **Implemented (Commit 1)** |
| Empty Backend Package Structure | `backend/app/*/` | **Scaffolded (Commit 1)** |
| Environment Template | `backend/.env.example` | **Implemented (Commit 1)** |
| React + TypeScript + Tailwind Landing Page | `frontend/src/` | **Implemented (Commit 2)** |
| Project Documentation | `README.md`, `docs/*.md` | **Implemented (Commit 3)** |
| Privacy Gateway Orchestration | `backend/app/services/`, `backend/app/api/` | **Proposed (Phase 4)** |
| PII Detection Engine (Presidio, spaCy, custom recognizers/validators) | `backend/app/detection/` | **Proposed (Phase 2)** |
| Risk Classification & Policy Engine | `backend/app/core/`, `backend/app/services/` | **Proposed (Phases 2–3)** |
| Redaction Engine | `backend/app/redaction/` | **Proposed (Phase 3)** |
| External AI Provider Layer (Mock first) | `backend/app/providers/` | **Proposed (Phase 4)** |
| Database Layer (PostgreSQL, SQLAlchemy, Alembic) | `backend/app/database/`, `backend/app/models/` | **Proposed (Phases 3–5)** |
| Auth (JWT, Argon2id, API Keys) & Audit Logging | `backend/app/core/`, `backend/app/services/` | **Proposed (Phase 5)** |

## 2. Proposed End-to-End Pipeline

The core architectural flow ensures sensitive input is inspected, classified, governed by policy, redacted, and optionally reviewed before any outbound forwarding occurs:

```mermaid
flowchart LR
    Input["User Input"] --> GW["Privacy Gateway"]
    GW --> Detect["PII Detection Engine"]
    Detect --> Risk["Risk Classification"]
    Risk --> Policy["Policy Engine"]
    Policy --> Redact["Redaction Engine"]
    Redact --> Review["User Review"]
    Review --> Provider["External AI Provider"]
```

### Module Responsibilities

| Module | Primary Responsibility |
|--------|------------------------|
| **User Input** | Plain-text prompt, support note, or payload submitted via UI or REST client. |
| **Privacy Gateway** | Entry orchestrator handling validation, authentication (Phase 5), size limits, request correlation IDs, fail-closed error handling, and pipeline coordination. |
| **PII Detection Engine** | Runs Microsoft Presidio, spaCy NER, custom Indian PII regex/pattern recognizers, and algorithmic/contextual validators to return normalized entity spans (`entity_type`, `start`, `end`, `score`, `source`). |
| **Risk Classification** | Maps detected entity types and confidence scores to risk tiers (e.g., High, Medium, Low) based on potential exposure impact. |
| **Policy Engine** | Evaluates user/workspace rules specifying actions per category (`redact`, `mask`, `block`, `warn`, or `allow`). |
| **Redaction Engine** | Applies non-overlapping span transformations—full redaction, partial masking, or category-based placeholders—producing sanitized text and PII-free summary metadata. |
| **User Review** | Presents highlighted findings and the proposed sanitized output so the user can verify, adjust, or abort forwarding. |
| **External AI Provider** | Adapter interface (`backend/app/providers/`) sending only approved, sanitized text downstream (starts with a mock provider in Phase 4). |

## 3. Security Boundaries

```mermaid
flowchart TB
    subgraph ClientZone["Untrusted / Client Zone"]
        Browser["React Frontend (frontend/)"]
        APIClient["External API Client"]
    end

    subgraph TrustZone["DPDP Shield Trust Boundary (Backend)"]
        API["FastAPI API Layer (app/api)"]
        Auth["Auth & Rate Limit Layer (Planned)"]
        GW["Privacy Gateway & Services (app/services)"]
        Engine["Detection, Policy & Redaction Engines"]
        DB[("PostgreSQL Metadata Store (Planned)")]
    end

    subgraph ExternalZone["External Provider Zone"]
        AI["External / Mock AI Provider (app/providers)"]
    end

    Browser -->|"HTTPS (planned)"| API
    APIClient -->|"HTTPS + API Key / JWT (planned)"| API
    API --> Auth
    Auth --> GW
    GW --> Engine
    GW -->|"Metadata & audit only (no raw PII)"| DB
    GW -->|"Sanitized payload only (after policy & review)"| AI
```

Key boundary rules:

1. **Client ↔ Backend:** Treat all incoming text, headers, and policy selections as untrusted; validate strictly with Pydantic schemas.
2. **Gateway ↔ Database:** Persist only operational metadata, policies, hashed credentials, and PII-free audit summaries—not raw user prompts by default.
3. **Gateway ↔ External Provider:** Cross this boundary *only* after detection, policy enforcement, and redaction succeed (fail-closed design).

## 4. Frontend Architecture

Currently implemented in `frontend/` (Commit 2):

- **Framework:** React 18, TypeScript, Vite, Tailwind CSS v4, Lucide React.
- **Structure:**
  - `frontend/src/components/layout/` — `Container`, `Navbar`, `Footer`.
  - `frontend/src/components/ui/` — `Button`, `SectionHeading`, `FeatureCard`.
  - `frontend/src/pages/` — `LandingPage`.
  - `frontend/src/data/` — static structured content (`landingData.ts`).
  - `frontend/src/styles/` — Tailwind theme and base CSS (`index.css`).
- **Planned evolution (Phases 2–5):** Typed API client layer, interactive scan/redaction workspace, user review diff view, policy configuration UI, and authenticated dashboard routes (React Router if multi-page routing is introduced).

## 5. Backend Architecture

Currently scaffolded in `backend/app/` (Commit 1), with only `main.py` exposing `GET /` and `GET /health`:

- `app/main.py` — FastAPI initialization, metadata, and health/root routes *(Implemented)*.
- `app/core/` — Settings, security utilities, JWT/Argon2id helpers, structured logging *(Proposed)*.
- `app/api/` — Versioned REST routers and FastAPI dependencies *(Proposed)*.
- `app/schemas/` — Pydantic request/response contracts *(Proposed)*.
- `app/services/` — Business logic orchestration and Privacy Gateway *(Proposed)*.
- `app/detection/` — Presidio analyzer wrapper, `recognizers/`, and `validators/` *(Proposed)*.
- `app/redaction/` — Full redaction, partial masking, and placeholder engines *(Proposed)*.
- `app/providers/` — Abstract provider interface and mock/external AI adapters *(Proposed)*.
- `app/models/` — SQLAlchemy ORM models *(Proposed)*.
- `app/database/` — Engine, session management, and Alembic migrations *(Proposed)*.

## 6. Detection Pipeline (Proposed — Phase 2)

```mermaid
flowchart TD
    Text["Normalized Input Text"] --> Regex["Custom Indian Regex & Pattern Recognizers"]
    Text --> NLP["spaCy / Presidio Contextual Recognizers"]
    Regex --> Validate["Format & Checksum Validators"]
    NLP --> Merge["Span Deduplication & Overlap Resolution"]
    Validate --> Merge
    Merge --> Score["Confidence & Risk Classification"]
    Score --> Output["Structured Entity List"]
```

Design considerations:

- **Overlap resolution:** Prefer higher-priority/validated spans when two recognizers match overlapping character offsets.
- **Extensibility:** Each Indian identifier type implements a self-contained recognizer/validator module under `backend/app/detection/`.
- **Optional ML upgrade:** Transformer-based NER models remain optional for future phases to keep baseline setup fast and lightweight.

## 7. Redaction Pipeline (Proposed — Phase 3)

1. Accept original text, validated entity spans, and the active policy.
2. Determine the configured action per category:
   - **Full redaction:** Replace entire span with a marker (e.g., `[AADHAAR_REDACTED]`).
   - **Partial masking:** Preserve minimal non-sensitive context where permitted (e.g., last 4 digits).
   - **Category placeholder:** Replace with indexed placeholders to preserve readability when needed.
   - **Block:** Reject outbound forwarding if a restricted category is detected.
3. Apply replacements from **highest start index to lowest** so earlier character offsets remain valid.
4. Return sanitized text and structured redaction counts (without echoing raw matched values in logs).

## 8. Database Responsibilities (Proposed — Phases 3–5)

Planned stack: **PostgreSQL**, **SQLAlchemy**, **Alembic**.

| Data Category | Examples | Raw PII Stored? |
|---------------|----------|-----------------|
| **Users & Auth** | User ID, email, Argon2id password hash, role, status | Account metadata only |
| **API Keys** | Key prefix, hashed key value, owner, scopes, expiry | No plaintext keys |
| **Redaction Policies** | Policy name, enabled entity types, action per category | No |
| **Audit Events** | Timestamp, actor ID, request ID, entity counts by type, outcome | **No raw prompts or matched PII** |

## 9. Error-Handling Strategy (Proposed)

- **Fail-Closed Gateway:** If the detection engine, policy evaluator, or redactor raises an unexpected error, return a safe `5xx` error and **do not forward** the uninspected input to any external provider.
- **Strict Input Validation:** Return structured `422` validation errors for malformed payloads or oversized text.
- **Sanitized Error Responses:** Never include stack traces, internal file paths, database errors, secrets, or submitted prompt text in client-facing error payloads.
- **Request Correlation:** Attach a generated request ID to responses and server logs for safe debugging without exposing PII.

## 10. Related Documentation

- [Project Overview](PROJECT_OVERVIEW.md)
- [Development Roadmap](ROADMAP.md)
- [Security & Privacy Design](SECURITY.md)
- [Evaluation Methodology](EVALUATION.md)
