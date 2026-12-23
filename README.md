# DPDP Shield

**AI-Powered Indian Personal Data Detection, Protection and Redaction Platform**

> **Current Status (Commit 3 — Documentation):** Commits 1–3 complete the **Phase 1 Foundation**: repository structure, FastAPI backend skeleton (`/` and `/health`), React + TypeScript + Tailwind landing page, and comprehensive project documentation. **PII detection, redaction, database persistence, authentication, AI gateway forwarding, and evaluation benchmarks are planned and not yet implemented.**
>
> **Important Disclaimer:** DPDP Shield is a **privacy engineering tool**, not a legal compliance guarantee. It is not certified for, and does not guarantee compliance with, India's [Digital Personal Data Protection Act, 2023](https://www.indiacode.nic.in/handle/123456789/21865) or the **Digital Personal Data Protection Rules, 2025**.

---

## 1. Introduction

DPDP Shield is a portfolio-quality software platform designed to detect, classify, review, and redact sensitive Indian personal data in user-provided text before it is forwarded to external AI services or third-party applications.

Target identifier categories (planned):
- Aadhaar numbers
- PAN numbers
- Indian phone numbers
- Email addresses
- UPI IDs
- Bank account numbers
- IFSC codes
- Personal addresses

## 2. Problem Statement

Engineering teams in India frequently send unstructured text—support tickets, operational notes, chat transcripts, and LLM prompts—to third-party services and generative AI APIs. Existing PII scanners are often optimized for Western identifier formats, leading to missed Indian identifiers, false positives on digit-heavy non-PII (e.g., invoice/order IDs), poor handling of Hinglish/Tanglish text, and accidental outbound leakage.

## 3. Proposed Solution

DPDP Shield introduces a modular **Privacy Gateway** that intercepts user-submitted text, runs Indian-specific detection and validation, classifies risk, applies configurable redaction policies, enables optional human review, and forwards **only sanitized payloads** to downstream providers (fail-closed if protection fails).

## 4. Project Objectives

1. Provide extensible, modular detection tailored for Indian personal identifiers.
2. Reduce false positives through structural/format validation and contextual cues.
3. Offer configurable redaction modes (full redaction, partial masking, category-based placeholders).
4. Enforce privacy-by-design practices: data minimization, no unnecessary raw prompt storage, and PII-free audit metadata.
5. Measure effectiveness empirically using a synthetic, reproducible evaluation harness.

## 5. Target Users & Practical Use Cases

- **Backend & AI Developers:** Scrub outbound LLM prompts and API payloads before calling external providers.
- **Security & Privacy Engineers:** Enforce category-based redaction policies and audit metadata without storing raw PII.
- **Product Teams in India:** Reduce accidental exposure of sensitive customer details in support logs and internal tools.

## 6. Key Planned Features

*None of the items below are implemented yet; they reflect Phases 2–6.*

- **Indian PII Detection:** Microsoft Presidio, spaCy, regex patterns, custom Indian recognizers, and validators.
- **Risk Classification & Policy Engine:** Category-level rules (`redact`, `mask`, `block`, `warn`, `allow`).
- **Redaction Engine:** Full redaction, partial masking, and placeholder replacement.
- **Privacy Gateway & Review Workflow:** Human-in-the-loop review before forwarding to a mock/external AI provider.
- **Authentication & Audit Trail:** JWT auth, Argon2id password hashing, scoped API keys, and PII-free audit logs.
- **Multilingual & Code-Mixed Support (Future):** English, Hinglish, Tanglish, and informal text evaluation.

## 7. System Architecture Overview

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

- **Currently implemented:** FastAPI skeleton (`GET /`, `GET /health`, `/docs`) in `backend/app/main.py` and the responsive landing page in `frontend/`.
- **Proposed:** Gateway orchestration, detection/validation, policy engine, redaction, database persistence, authentication, and provider adapters.

See [System Architecture](docs/ARCHITECTURE.md) for security boundaries, module responsibilities, and error-handling design.

## 8. Technology Stack

| Layer | Planned Stack | Current Status |
|-------|---------------|----------------|
| **Frontend** | React, TypeScript, Vite, Tailwind CSS, Lucide React | **Configured (Commit 2)** |
| **Backend** | Python, FastAPI, Uvicorn, Pydantic, python-dotenv | **Configured (Commit 1)** |
| **Detection** | Microsoft Presidio, spaCy, custom Indian PII recognizers, optional transformers (future) | Planned (Phase 2) |
| **Database** | PostgreSQL, SQLAlchemy, Alembic | Planned (Phases 3–5) |
| **Security** | JWT authentication, Argon2id password hashing, environment-based secrets | Planned (Phase 5) |
| **Testing & CI/CD** | Pytest, HTTPX *(configured)*; Vitest, Playwright, Docker, GitHub Actions *(planned)* | Partial |

## 9. Repository Structure

```text
DPDP_Shield/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                  # FastAPI app (GET /, GET /health)
│   │   ├── api/                     # Planned: REST routers
│   │   ├── core/                    # Planned: settings, auth, logging
│   │   ├── database/                # Planned: DB session & Alembic
│   │   ├── detection/
│   │   │   ├── recognizers/         # Planned: Presidio & custom recognizers
│   │   │   └── validators/          # Planned: format/checksum validators
│   │   ├── models/                  # Planned: SQLAlchemy ORM models
│   │   ├── providers/               # Planned: mock & external AI adapters
│   │   ├── redaction/               # Planned: masking & redaction engines
│   │   ├── schemas/                 # Planned: Pydantic schemas
│   │   └── services/                # Planned: gateway & business logic
│   ├── tests/                       # Planned: Pytest & HTTPX tests
│   ├── .env.example                 # Environment variable placeholders
│   └── requirements.txt             # Minimal backend dependencies
├── frontend/
│   ├── public/favicon.svg
│   ├── src/
│   │   ├── assets/.gitkeep
│   │   ├── components/
│   │   │   ├── layout/              # Container, Navbar, Footer
│   │   │   └── ui/                  # Button, SectionHeading, FeatureCard
│   │   ├── data/landingData.ts
│   │   ├── pages/LandingPage.tsx
│   │   ├── styles/index.css
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
├── datasets/
│   ├── raw/.gitkeep                 # Planned: raw synthetic datasets
│   └── processed/.gitkeep           # Planned: processed evaluation splits
├── evaluation/.gitkeep              # Planned: benchmark scripts & reports
├── docs/
│   ├── ARCHITECTURE.md
│   ├── EVALUATION.md
│   ├── PROJECT_OVERVIEW.md
│   ├── ROADMAP.md
│   └── SECURITY.md
├── .gitignore
├── LICENSE
└── README.md
```

## 10. Installation & Local Setup

### Backend (FastAPI)

```powershell
# From repository root
python -m venv backend\.venv
backend\.venv\Scripts\Activate.ps1
pip install -r backend\requirements.txt

# Optional: copy env template (never commit .env)
Copy-Item backend\.env.example backend\.env

# Start backend server
cd backend
uvicorn app.main:app --reload
```

- Root endpoint: `http://127.0.0.1:8000/`
- Health endpoint: `http://127.0.0.1:8000/health`
- Interactive OpenAPI docs: `http://127.0.0.1:8000/docs`

### Frontend (React + Vite)

```powershell
# From repository root
npm install --prefix frontend
npm run dev --prefix frontend

# Production build & type check
npm run build --prefix frontend
```

- Local dev server: `http://127.0.0.1:5173/`

## 11. Current Development Status

- **Commit 1 — Initial project structure and configuration:** Complete.
- **Commit 2 — Initial frontend layout and UI components:** Complete.
- **Commit 3 — Project documentation and development roadmap:** Complete.

No backend PII detection, redaction, authentication, database, or AI gateway code has been implemented yet.

## 12. Development Roadmap

1. **Phase 1 — Foundation** *(Commits 1–3 complete)*
2. **Phase 2 — Core PII Detection** *(Planned)*
3. **Phase 3 — Redaction Engine** *(Planned)*
4. **Phase 4 — Privacy Gateway** *(Planned)*
5. **Phase 5 — Security and Authentication** *(Planned)*
6. **Phase 6 — Evaluation and Optimization** *(Planned)*
7. **Phase 7 — Deployment** *(Planned)*

Full milestone checklist: [docs/ROADMAP.md](docs/ROADMAP.md).

## 13. Testing & Evaluation Strategy

- **Unit & API Testing:** Pytest and HTTPX (backend); Vitest and Playwright (planned for frontend).
- **Detection Evaluation (Phase 6):** Precision, recall, F1-score, FPR, FNR, latency, throughput, redaction success rate, and outbound leakage checks across English, Hinglish, Tanglish, and informal mixed text using a **proposed synthetic dataset** of fabricated identifiers.

Details: [docs/EVALUATION.md](docs/EVALUATION.md).

## 14. Security & Privacy Considerations

Planned controls include data minimization, avoiding storage of original prompts, environment-based secrets management, JWT authentication, Argon2id password hashing, fail-closed gateway behaviour, and PII-free audit logs. None of these runtime controls are implemented yet; see [docs/SECURITY.md](docs/SECURITY.md) for current limitations.

## 15. Future Enhancements

- Optional transformer-based NER models for improved contextual recall.
- Expanded Indian regional language and code-mixed coverage.
- Document/file scanning workflows beyond plain text.
- Richer policy templates and evaluation dashboards.

---

## Documentation Index

- [Project Overview](docs/PROJECT_OVERVIEW.md)
- [System Architecture](docs/ARCHITECTURE.md)
- [Development Roadmap](docs/ROADMAP.md)
- [Security & Privacy Design](docs/SECURITY.md)
- [Evaluation Methodology](docs/EVALUATION.md)

## Official Regulatory References

- **India Code — Digital Personal Data Protection Act, 2023:** <https://www.indiacode.nic.in/handle/123456789/21865>
- **MeitY — DPDP Act, 2023:** <https://www.meity.gov.in/content/digital-personal-data-protection-act-2023>
- **MeitY — Data Protection Framework:** <https://www.meity.gov.in/data-protection-framework>
- **MeitY — Acts and Policies (DPDP Rules, 2025):** <https://www.meity.gov.in/content/acts-and-policies>

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE).
