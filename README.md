# DPDP Shield

**AI-Powered Indian Personal Data Detection, Protection and Redaction Platform**

> **Project Status:** Initial Foundation (Commit 1) — Repository structure, FastAPI backend skeleton, environment template, and documentation are in place. PII detection, validation, redaction, multilingual processing, database persistence, AI gateway integration, and the frontend dashboard are **planned** and **not yet implemented**.

---

## Project Overview

DPDP Shield is a planned platform designed to help engineering teams detect, classify, validate, and redact Indian Personally Identifiable Information (PII) in text and application payloads to support compliance workflows under India's **Digital Personal Data Protection (DPDP) Act, 2023**.

This repository currently contains **only the initial project foundation** — a clean, modular backend skeleton built with FastAPI, ready for incremental development.

---

## Real-World Problem

Organizations operating in India increasingly transmit unstructured text—customer support logs, documents, chat transcripts, and LLM prompts—that can accidentally expose sensitive personal identifiers such as Aadhaar numbers, PANs, Indian mobile numbers, bank/UPI identifiers, passport numbers, and voter IDs. Existing off-the-shelf PII tools are often tuned primarily for Western identifiers and formats, leading to missed detections, high false-positive rates, or accidental leakage to third-party AI providers.

---

## Proposed Solution

DPDP Shield aims to provide a modular, extensible detection and redaction backend with:

- Domain-specific **recognizers and validators** tailored for Indian personal identifiers.
- Configurable **redaction and anonymization strategies** (masking, token replacement, hashing).
- A **provider abstraction layer** so sensitive data can be scrubbed before reaching downstream systems or external AI services.
- Structured **evaluation and benchmarking workflows** to measure precision, recall, and latency on curated datasets.

---

## Key Planned Features

*None of the items below are implemented in Commit 1; they represent the planned scope.*

- [ ] Indian PII detection recognizers (e.g., Aadhaar, PAN, phone numbers, email, UPI/IFSC, passport, voter ID)
- [ ] Algorithmic validators (e.g., checksum/format verification to reduce false positives)
- [ ] Multilingual and code-mixed Indian text processing (planned for later phases)
- [ ] Configurable redaction strategies (masking, placeholder tokens, reversible tokenization)
- [ ] REST API endpoints for scanning, validating, and redacting payloads
- [ ] AI gateway / provider integration layer to scrub outbound prompts
- [ ] Persistent audit logging and database integration
- [ ] Interactive web frontend for inspection and policy management
- [ ] Evaluation harness and benchmark datasets in `datasets/` and `evaluation/`

---

## Proposed Architecture

The planned end-to-end flow separates API routing, detection, validation, redaction, and external provider integrations:

```mermaid
flowchart LR
    Client["Client / Frontend (Planned)"] --> API["FastAPI Layer (app/api)"]
    API --> Service["Service Layer (app/services)"]
    Service --> Detect["Detection Engine (app/detection)"]
    Detect --> Recog["Recognizers"]
    Detect --> Valid["Validators"]
    Service --> Redact["Redaction Engine (app/redaction)"]
    Service --> Provider["Provider Layer (app/providers)"]
    Service --> DB["Database Layer (app/database)"]
```

**Implemented in Commit 1:**
- `backend/app/main.py` with `GET /` and `GET /health`
- Interactive OpenAPI documentation at `/docs`
- Empty package scaffolding for future modules

---

## Technology Stack

### Currently Configured
- **Language:** Python 3.x
- **Web Framework:** FastAPI
- **ASGI Server:** Uvicorn
- **Data Validation:** Pydantic
- **Configuration:** python-dotenv
- **Testing:** Pytest, HTTPX

### Planned (Not Yet Added)
- Database ORM & migration tooling
- Frontend framework inside `frontend/`
- NLP / ML models and evaluation tooling (intentionally excluded from Commit 1 to keep the foundation lightweight)

---

## Repository Structure

```text
dpdp-shield/
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py              # FastAPI app initialization, / and /health
│   │   ├── core/                # Planned: config, security, logging
│   │   ├── api/                 # Planned: API routers and dependencies
│   │   ├── detection/           # Planned: PII detection orchestration
│   │   │   ├── recognizers/     # Planned: pattern/ML recognizers
│   │   │   └── validators/      # Planned: format/checksum validators
│   │   ├── redaction/           # Planned: masking & anonymization logic
│   │   ├── providers/           # Planned: external/AI provider integrations
│   │   ├── models/              # Planned: database models
│   │   ├── schemas/             # Planned: Pydantic request/response schemas
│   │   ├── services/            # Planned: business logic layer
│   │   └── database/            # Planned: DB session & migrations
│   │
│   ├── tests/                   # Planned: unit & integration tests
│   ├── requirements.txt         # Minimal backend dependencies
│   └── .env.example             # Environment variable template
│
├── frontend/                    # Placeholder for future frontend app
├── datasets/
│   ├── raw/                     # Placeholder for raw datasets
│   └── processed/               # Placeholder for processed datasets
├── evaluation/                  # Placeholder for benchmark scripts/results
├── docs/                        # Placeholder for project documentation
│
├── .gitignore
├── README.md
└── LICENSE
```

---

## Local Backend Setup

### 1. Navigate to the backend directory

```bash
cd backend
```

### 2. Create and activate a virtual environment

**Windows (PowerShell):**
```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

**macOS / Linux:**
```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables (optional for Commit 1)

Copy `.env.example` to `.env` and fill in local values when needed:

**Windows (PowerShell):**
```powershell
Copy-Item .env.example .env
```

**macOS / Linux:**
```bash
cp .env.example .env
```

Never commit `.env` or real secrets to version control.

---

## Running the Application

From the `backend/` directory with the virtual environment activated:

```bash
uvicorn app.main:app --reload
```

### Available Endpoints (Implemented)

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/` | Welcome message and running status |
| `GET` | `/health` | Service health check |

Example responses:

`GET /`
```json
{
  "message": "Welcome to DPDP Shield",
  "status": "running"
}
```

`GET /health`
```json
{
  "status": "healthy",
  "service": "dpdp-shield-backend"
}
```

### API Documentation

Once the server is running, FastAPI exposes interactive documentation at:

- **Swagger UI:** http://127.0.0.1:8000/docs
- **ReDoc:** http://127.0.0.1:8000/redoc

---

## Development Roadmap

1. **Commit 1 — Initial Project Setup (Completed):** Repository structure, minimal FastAPI app (`/` and `/health`), `.env.example`, `.gitignore`, README, and MIT License.
2. **Core Configuration & Testing:** Settings management, structured logging, CORS configuration, and automated endpoint tests.
3. **Detection Engine Foundation:** Indian PII recognizers and deterministic validators.
4. **Redaction & API Layer:** Redaction strategies and versioned REST endpoints.
5. **Persistence & Evaluation:** Database models, audit trail, synthetic datasets, and accuracy benchmarks.
6. **AI Gateway & Multilingual Support:** Outbound prompt scrubbing and extended Indian language support.
7. **Frontend Dashboard:** User interface for interactive scanning, redaction preview, and evaluation reports.

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
