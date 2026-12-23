# Project Overview

> **Document Status:** Commit 3 — Project Documentation. Describes the background, requirements, and scope of **DPDP Shield**. No detection, redaction, database, authentication, or AI gateway logic is implemented yet.

## 1. Project Background

**DPDP Shield** is an independent, portfolio-grade software engineering project building an **AI-Powered Indian Personal Data Detection, Protection, and Redaction Platform**.

Modern software teams increasingly route unstructured text—customer support transcripts, KYC notes, HR tickets, logs, and LLM prompts—into third-party APIs and generative AI services. When those payloads contain Indian personal identifiers, accidental leakage creates privacy, security, and governance risks.

DPDP Shield is designed as a **privacy engineering tool** to help developers detect, classify, review, and redact sensitive Indian personal data before it leaves an application's trust boundary. It is **not** a legal compliance guarantee and does **not** certify compliance with the [Digital Personal Data Protection Act, 2023](https://www.indiacode.nic.in/handle/123456789/21865) or the **Digital Personal Data Protection Rules, 2025** published via [MeitY](https://www.meity.gov.in/content/acts-and-policies).

## 2. Problem Definition

Teams handling Indian user data face several practical engineering gaps:

1. **Western-centric tooling:** Many open-source and commercial PII scanners focus heavily on US/EU identifiers (SSN, IBAN, ZIP codes) and miss or misclassify Indian formats such as Aadhaar, PAN, UPI IDs, IFSC codes, and Indian phone numbers.
2. **Unstructured and code-mixed text:** Real-world Indian communication frequently mixes English with Hindi (*Hinglish*), Tamil (*Tanglish*), or informal shorthand, reducing the reliability of naive regex-only filters.
3. **High false positives:** Digit-heavy strings (order IDs, timestamps, invoice numbers) are easily mistaken for Aadhaar or bank account numbers without structural validation and surrounding context.
4. **Accidental outbound leakage:** Developers calling external LLMs or analytics APIs often lack a consistent sanitization layer with human review before prompts are forwarded.

## 3. Why Indian PII Protection Matters

India's statutory privacy framework—the **Digital Personal Data Protection (DPDP) Act, 2023** and the **Digital Personal Data Protection Rules, 2025**—establishes principles around lawful processing, data minimization, and reasonable security safeguards for digital personal data.

From an engineering perspective, protecting Indian personal identifiers reduces the blast radius of:

- Sensitive identity numbers (e.g., Aadhaar, PAN) appearing in logs, issue trackers, or LLM prompts.
- Financial identifiers (e.g., UPI IDs, bank account numbers, IFSC codes) leaking into third-party vendor systems.
- Contact and location details (e.g., Indian mobile numbers, email addresses, residential addresses) being unnecessarily retained or exposed.

*For authoritative legal text, refer to the official resources listed in Section 9.*

## 4. Target Users

| User Group | Primary Need |
|------------|--------------|
| **Backend & AI Application Developers** | Sanitize user prompts and unstructured text before calling external LLM APIs or third-party services. |
| **Security & Privacy Engineers** | Define category-based redaction policies, review audit metadata, and evaluate detector precision/recall. |
| **Startups & Product Teams in India** | Integrate lightweight, configurable PII detection and masking without sending raw prompts to unnecessary external tools. |
| **Reviewers & Portfolio Evaluators** | Inspect a modular, well-documented, empirically evaluated privacy engineering architecture. |

## 5. Functional Requirements (Planned)

*All items below represent planned capabilities for Phases 2–6; none are implemented in Commit 3.*

- **FR-01 — Text Submission:** Accept plain-text payloads through REST API endpoints and a web interface.
- **FR-02 — Indian PII Detection:** Detect target identifiers including Aadhaar numbers, PAN numbers, Indian phone numbers, email addresses, UPI IDs, bank account numbers, IFSC codes, and personal addresses.
- **FR-03 — Contextual & Structural Validation:** Apply regex rules, algorithmic/format checks, and contextual cues to reduce false positives.
- **FR-04 — Risk Classification:** Tag each detected entity with its identifier category and configurable sensitivity/risk level.
- **FR-05 — Configurable Redaction:** Support full redaction, partial masking, and category-based placeholder replacement driven by policies.
- **FR-06 — Human Review Workflow:** Allow users to inspect detected spans and redacted output before approving outbound forwarding.
- **FR-07 — Privacy Gateway Forwarding:** Route only approved, sanitized payloads to downstream/mock external AI providers.
- **FR-08 — Authentication & API Keys:** Support JWT-based user authentication, authorization, and scoped API keys (Phase 5).
- **FR-09 — Audit Metadata Logging:** Record event metadata (timestamp, entity counts, categories, policy applied) without storing raw sensitive payloads.
- **FR-10 — Evaluation Harness:** Provide reproducible scripts to measure precision, recall, F1, false-positive/negative rates, and latency on synthetic datasets.

## 6. Non-Functional Requirements (Planned)

- **Privacy by Design:** Minimize retention; avoid persisting raw prompts or unredacted PII by default.
- **Security:** Fail-closed gateway behaviour when detection or policy checks fail; environment-based secret management; Argon2id password hashing (Phase 5).
- **Modularity & Extensibility:** Isolate recognizers, validators, policies, redactors, and providers so new entity types can be added with minimal coupling.
- **Performance:** Target low-latency processing suitable for interactive review and API gateway workflows (measured in Phase 6; no benchmark claims yet).
- **Testability:** Maintain automated unit, integration, and end-to-end tests using Pytest, HTTPX, Vitest, and Playwright.
- **Observability:** Emit structured, PII-free logs and consistent error responses.
- **Usability & Accessibility:** Provide a clean, responsive, semantic UI built with React, TypeScript, and Tailwind CSS.

## 7. Project Scope

### In Scope (Across Phases 1–7)

- Modular FastAPI backend and React/TypeScript frontend.
- Text-based Indian PII detection using Microsoft Presidio, spaCy, and custom recognizers/validators.
- Optional transformer-based models explored in future phases.
- Configurable redaction and policy engine.
- Privacy gateway flow with user review and a mock external AI provider.
- PostgreSQL persistence with SQLAlchemy and Alembic for metadata, policies, users, and audit logs.
- JWT authentication, Argon2id hashing, and API key management.
- Synthetic evaluation dataset and quantitative benchmarking in `datasets/` and `evaluation/`.
- Containerization (Docker), CI/CD (GitHub Actions), and deployment documentation.

### Out of Scope

- Legal advice, formal regulatory certification, or a guarantee of DPDP Act compliance.
- OCR / image / PDF / audio / video scanning in the initial release.
- Automated processing of real citizen personal data during development and benchmarking (only synthetic fabricated identifiers are used).
- Replacing enterprise-grade DLP (Data Loss Prevention) suites, SIEMs, or Hardware Security Modules (HSMs).
- Production hosting of real proprietary third-party LLM credentials or unredacted data forwarding.

## 8. Related Documentation

- [README](../README.md)
- [System Architecture](ARCHITECTURE.md)
- [Development Roadmap](ROADMAP.md)
- [Security & Privacy Design](SECURITY.md)
- [Evaluation Methodology](EVALUATION.md)

## 9. Official Regulatory References

- **India Code — The Digital Personal Data Protection Act, 2023 (Act No. 22 of 2023):** <https://www.indiacode.nic.in/handle/123456789/21865>
- **MeitY — Digital Personal Data Protection Act, 2023:** <https://www.meity.gov.in/content/digital-personal-data-protection-act-2023>
- **MeitY — Data Protection Framework:** <https://www.meity.gov.in/data-protection-framework>
- **MeitY — Acts and Policies (DPDP Rules, 2025 notifications):** <https://www.meity.gov.in/content/acts-and-policies>
