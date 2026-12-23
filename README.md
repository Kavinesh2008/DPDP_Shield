# 🛡️ DPDP SHIELD

### Your Data. Your Control. Your Privacy.

**An AI-powered Indian Personal Data Detection, Protection and Redaction Platform.**

![Project](https://img.shields.io/badge/PROJECT-DPDP%20SHIELD-2563EB?style=for-the-badge)
![Domain](https://img.shields.io/badge/DOMAIN-CYBERSECURITY-0891B2?style=for-the-badge)
![Status](https://img.shields.io/badge/STATUS-IN%20DEVELOPMENT-8B5CF6?style=for-the-badge)

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)

> 🔐 **Privacy should happen before data leaves your application — not after it gets exposed.**

---

## 🌌 01 — The Big Idea

Imagine sending a prompt to an AI application:

```text
Please help me prepare a customer report.

Customer: Rahul
Aadhaar: 1234 5678 9012
PAN: ABCDE1234F
Phone: 9876543210
Email: rahul@example.com
```

What if sensitive personal information is unintentionally sent to an external AI provider?

This is the problem **DPDP Shield** aims to address.

DPDP Shield is designed as an intelligent privacy protection layer that identifies sensitive Indian personal information, applies configurable redaction policies and prepares safer content before it reaches external AI services.

### Our mission

**Detect → Classify → Protect → Review → Forward Safely**

---

## 🚨 02 — The Problem

| Challenge | Potential risk |
|---|---|
| Personal information in AI prompts | Unintended data exposure |
| Indian-specific identifiers | Generic detection limitations |
| Unstructured text | Difficult entity identification |
| Hinglish and Tanglish | Language and context challenges |
| Incorrect detection | False positives and missed information |
| External API communication | Sensitive information leaving application boundaries |

### 🇮🇳 Why Indian PII?

DPDP Shield focuses on personal information relevant to Indian application scenarios.

| Data category | Example |
|---|---|
| Aadhaar | Aadhaar-like identifier |
| PAN | PAN-like identifier |
| Phone | Indian mobile number |
| Email | Personal email address |
| UPI | UPI identifier |
| Bank account | Account number |
| IFSC | IFSC code |
| Address | Residential address |

All development and testing examples should use fabricated identifiers, never real personal information.

---

## 🛡️ 03 — The Proposed Solution

DPDP Shield introduces a privacy gateway between the user and external services.

### Protection pipeline

```mermaid
flowchart TD
    A["👤 User Input"] --> B["🚪 Privacy Gateway"]
    B --> C["🔍 PII Detection"]
    C --> D["🧠 Risk Classification"]
    D --> E["⚙️ Policy Engine"]
    E --> F["🔐 Redaction Engine"]
    F --> G["👀 User Review"]
    G --> H["✅ Sanitized Content"]
    H --> I["🌐 External AI Provider"]
```

**Core principle:** If the protection process fails, the original sensitive payload must not be forwarded. The proposed gateway will use fail-closed processing.

---

## ⚡ 04 — Core Features

The following are the intended capabilities. They will be implemented incrementally.

- 🔍 **Intelligent PII Detection:** Identify potentially sensitive Indian personal information using patterns, custom recognizers and contextual analysis.
- 🧠 **Context-Aware Classification:** Distinguish potential personal identifiers from ordinary numbers and unrelated text.
- 🔐 **Smart Redaction:** Apply configurable masking and replacement policies.
- 🚪 **Privacy Gateway:** Inspect application requests before they reach external AI providers.
- 👤 **Human-in-the-Loop Review:** Allow users to inspect detected information and proposed redactions.
- ⚙️ **Privacy Policies:** Configure how different personal information categories should be handled.
- 📋 **Secure Audit Metadata:** Maintain useful processing records while minimizing exposure of original content.
- 🌐 **Multilingual Detection:** Explore English, Hinglish, Tanglish and mixed-language text handling.

### Redaction examples

| Mode | Example |
|---|---|
| Full masking | `[REDACTED]` |
| Partial masking | `XXXX XXXX 1234` |
| Category replacement | `[AADHAAR_NUMBER]` |
| Policy-based blocking | Request not forwarded |

---

## 🧬 05 — Detection Intelligence

A hybrid detection architecture is proposed to combine deterministic techniques with contextual intelligence.

```mermaid
flowchart TD
    A["Input Text"] --> B["Preprocessing"]
    B --> C["Pattern Recognition"]
    B --> D["Contextual NLP"]
    C --> E["Entity Resolution"]
    D --> E
    E --> F["Structural Validation"]
    F --> G["Classified Entities"]
    G --> H["Policy Engine"]
```

| Technique | Responsibility |
|---|---|
| Regular expressions | Identify candidate patterns |
| Custom recognizers | Handle Indian-specific identifiers |
| Structural validation | Check formats and applicable checksums |
| NLP | Understand contextual information |
| Entity resolution | Combine overlapping results |
| Evaluation engine | Measure detection quality |

**Important:** A format-valid identifier is not proof that it belongs to a real person.

---

## 🏗️ 06 — System Architecture

DPDP Shield initially follows a **modular monolith architecture** to keep development manageable and maintain clear separation of responsibilities.

```mermaid
flowchart TB
    subgraph FRONTEND["PRESENTATION LAYER"]
        A["React + TypeScript"]
        B["Tailwind CSS"]
    end

    subgraph BACKEND["APPLICATION LAYER"]
        C["FastAPI"]
        D["Privacy Gateway"]
        E["Detection Engine"]
        F["Validation Engine"]
        G["Policy Engine"]
        H["Redaction Engine"]
    end

    subgraph STORAGE["DATA LAYER"]
        I[("PostgreSQL")]
        J["Audit Metadata"]
    end

    K["External AI Provider"]

    A --> C
    B -.-> A
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> K
    C --> I
    C --> J
```

### Architecture responsibilities

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React, TypeScript | User interface |
| Styling | Tailwind CSS | Interface design |
| Backend | FastAPI | Application services |
| Detection | Presidio, spaCy, custom recognizers | PII detection |
| Validation | Python | Identifier validation |
| Database | PostgreSQL | Planned data persistence |
| Security | JWT, Argon2id | Planned authentication |
| Testing | Pytest, HTTPX | Backend verification |

---

## 🎨 07 — Application Experience

The frontend is being designed with a modern cybersecurity SaaS direction.

| Interface | Purpose |
|---|---|
| 🏠 Landing Page | Introduce DPDP Shield |
| 🔍 Detection Workspace | Submit text for inspection |
| 🧠 Detection Results | Review identified information |
| 🔐 Redaction Preview | Inspect protected output |
| ⚙️ Policy Management | Configure privacy rules |
| 📊 Audit Interface | Review processing metadata |

*Actual application screenshots will be added after the corresponding interfaces are implemented.*

---

## 🧰 08 — Technology Stack

![Technology Stack](https://skillicons.dev/icons?i=python,fastapi,react,typescript,tailwind,postgres,docker,github)

| Category | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| UI | Tailwind CSS |
| Backend | Python, FastAPI |
| PII Detection | Microsoft Presidio, spaCy |
| Custom Detection | Python recognizers and validators |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Migrations | Alembic |
| Authentication | JWT, Argon2id |
| Testing | Pytest, HTTPX, Vitest, Playwright |
| Deployment | Docker, GitHub Actions |

*The stack includes planned technologies that have not yet been integrated.*

---

## 📁 09 — Project Structure

```text
DPDP_Shield/
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── core/
│   │   ├── api/
│   │   ├── detection/
│   │   │   ├── recognizers/
│   │   │   └── validators/
│   │   ├── redaction/
│   │   ├── providers/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── database/
│   ├── tests/
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── assets/
│       └── styles/
│
├── datasets/
│   ├── raw/
│   └── processed/
│
├── evaluation/
├── docs/
├── .gitignore
├── LICENSE
└── README.md
```

---

## 🔌 10 — API Reference

### Implemented foundation endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Application root |
| GET | `/health` | Backend health check |
| GET | `/docs` | Interactive API documentation |

### Planned API modules

| Module | Responsibility |
|---|---|
| Authentication | Registration and login |
| Detection | Sensitive entity identification |
| Redaction | Text transformation |
| Policies | Privacy rule management |
| Gateway | Protected request processing |
| Analytics | Evaluation and processing summaries |

---

## 🔬 11 — Testing and Evaluation

A privacy protection platform must be evaluated through measurable results.

### Proposed synthetic benchmark

An initial benchmark of 2,000 fabricated text samples is proposed.

| Category | Proposed samples |
|---|---:|
| English | 500 |
| Hinglish | 500 |
| Tanglish | 500 |
| Mixed / informal text | 500 |
| **Total** | **2,000** |

This dataset is a development proposal, not an existing completed dataset.

### Evaluation metrics

| Metric | Purpose |
|---|---|
| Precision | Correctness of detections |
| Recall | Coverage of sensitive entities |
| F1-score | Balance of precision and recall |
| False-positive rate | Incorrect detections |
| False-negative rate | Missed sensitive entities |
| Detection latency | Processing speed |
| Redaction success | Effectiveness of transformations |
| Leakage testing | Verify original PII is not forwarded |

---

## 🔒 12 — Security Principles

Security must be integrated into every stage of the processing pipeline.

- 🔐 **Data minimization:** Avoid unnecessary collection and retention.
- 🧹 **Privacy-first logging:** Do not expose original PII in ordinary logs.
- 🚫 **Fail-closed gateway:** Never forward unprotected data after a processing failure.
- 🔑 **Secrets management:** Keep credentials outside source control.
- 👤 **Access control:** Restrict protected resources.
- 🛡️ **Input validation:** Validate incoming requests and processing results.
- 📋 **Audit metadata:** Record processing information without unnecessarily exposing sensitive content.

These are architectural principles and planned controls, not a claim that all protections are already implemented.

---

## 🗺️ 13 — Development Roadmap

| Phase | Milestone | Status |
|---|---|---|
| 01 | Repository and backend foundation | ✅ |
| 02 | Initial frontend layout | ✅ |
| 03 | Project documentation | ✅ |
| 04 | Indian PII detection engine | 🔜 |
| 05 | Redaction engine | 🔜 |
| 06 | Privacy gateway | 🔜 |
| 07 | Authentication and security | 🔜 |
| 08 | Evaluation and optimization | 🔜 |
| 09 | Deployment and CI/CD | 🔜 |

### Upcoming engineering milestones

**Phase 04 — Detection Engine**
- Indian PII recognizers.
- Pattern-based detection.
- Identifier validation.
- Contextual detection.
- Unit tests.

**Phase 05 — Redaction Engine**
- Full and partial masking.
- Category-based replacement.
- Configurable policies.

**Phase 06 — Privacy Gateway**
- Request inspection.
- User review.
- Mock external provider.
- Sanitized payload forwarding.

**Phase 07 — Security**
- Authentication and authorization.
- API key management.
- Secure audit metadata.

**Phase 08 — Evaluation**
- Synthetic dataset.
- Precision, recall and F1.
- False-positive analysis.
- Performance and leakage testing.

**Phase 09 — Deployment**
- Docker.
- GitHub Actions.
- Cloud deployment.
- Final documentation.

---

## ⚖️ 14 — Regulatory Context

DPDP Shield is being developed with reference to India's digital personal data protection framework.

- [Digital Personal Data Protection Act, 2023 — India Code](https://www.indiacode.nic.in/)
- [Ministry of Electronics and Information Technology](https://www.meity.gov.in/)

**Disclaimer:** DPDP Shield is a privacy engineering project. It does not provide legal advice, guarantee legal compliance or represent an official DPDP certification.

---

## 🚀 15 — Future Vision

The long-term goal is to develop DPDP Shield into a reusable privacy protection layer for applications processing personal information.

Potential future enhancements:

- Developer-friendly privacy gateway APIs.
- Expanded Indian regional language support.
- Document-based PII detection.
- External AI provider integrations.
- Advanced contextual detection.
- Configurable privacy policy templates.
- Reproducible detection benchmarks.
- Advanced privacy analytics.

> **We are not just building another data detection tool. We are building a protection layer for the AI-driven world.**

---

## 👨‍💻 16 — Developer

### Kavinesh M

Computer Science & Engineering  
Sri Eshwar College of Engineering

Interested in building practical software systems across AI, cybersecurity and intelligent engineering.

---

# 🛡️ DPDP SHIELD

### Protecting Personal Data Before It Travels.

**Detect intelligently. Protect responsibly. Build securely.**

⭐ If you find this project interesting, consider giving the repository a star!
