# Security & Privacy Design

> **Document Status:** Commit 3 — Security Design Principles & Planned Controls. **None** of the authentication, encryption, database, gateway, or audit-logging controls described below are implemented yet. Do not deploy Commit 1–3 code to handle real sensitive personal data.

## 1. Security Posture Statement

DPDP Shield is a privacy engineering project aimed at reducing accidental exposure of Indian personal data in outbound text workflows. It does **not** guarantee legal compliance with the Digital Personal Data Protection Act, 2023 or the Digital Personal Data Protection Rules, 2025.

## 2. Sensitive Data Handling Principles

1. **Treat All Input as Sensitive:** Incoming text is assumed to potentially contain personal identifiers until inspected.
2. **Data Minimization:** Collect, process, and retain only the metadata required for protection and operational auditing.
3. **No Unnecessary Storage of Original Prompts:** Raw prompts and unredacted matched values must **not** be stored in the database, application logs, analytics events, or crash reports by default.
4. **Synthetic Data Only for Development:** Datasets, unit tests, UI previews, and evaluation benchmarks must use fabricated identifiers—never real citizen data.

## 3. Secrets Management

- **Template Only in Git:** Only `backend/.env.example` (containing safe placeholders) is tracked in version control.
- **Ignore Local Secrets:** `.gitignore` excludes `.env` and `.env.*` (with an explicit exception for `.env.example`).
- **Environment-Based Injection:** Planned runtime configuration loads `SECRET_KEY`, `DATABASE_URL`, JWT signing keys, and provider keys from environment variables or a secret manager in production.
- **No Hardcoded Credentials:** Never commit API keys, database passwords, or signing secrets in source code, docs, or tests.

## 4. Authentication & Authorization Plans (Phase 5)

- **User Authentication:** JWT-based stateless access tokens with explicit expiration and signature verification.
- **Password Hashing:** Argon2id for all stored user passwords.
- **Authorization:** Enforce ownership and role checks on policies, audit records, and API keys to prevent cross-user access (IDOR).
- **API Key Management:** Generate high-entropy keys, display plaintext only once at creation, store only cryptographic hashes at rest, support scoping and revocation.

## 5. API Validation & Input Controls (Phases 2–5)

- Validate all request and response payloads using strict Pydantic schemas.
- Enforce maximum payload size limits to prevent resource exhaustion and ReDoS-style abuse.
- Configure explicit CORS allowed origins via `CORS_ORIGINS` (avoid wildcard origins with credentials).
- Apply rate limiting on scan, gateway, and authentication endpoints.

## 6. Secure Error Handling & Fail-Closed Behaviour

- **Fail-Closed Privacy Gateway:** If detection, risk classification, policy evaluation, or redaction encounters an error or timeout, the gateway **must block** the request and refuse to forward uninspected content to external providers.
- **Non-Leaking Errors:** Return standardized error codes and messages to clients without stack traces, SQL errors, filesystem paths, secrets, or echoed input text.

## 7. PII-Free Audit Logging

Planned audit logs capture operational accountability without creating a secondary data-leakage risk:

- **Allowed Fields:** Event ID, request correlation ID, timestamp (UTC), actor/key identifier, policy ID/version, action taken (`redacted`, `masked`, `blocked`, `allowed`), detected entity categories, and per-category counts.
- **Prohibited Fields:** Raw submitted text, unredacted identifier values, plaintext API keys, passwords, or authorization tokens.

## 8. Known Security Limitations (Current State)

As of **Commit 3**:

- No PII detection or redaction logic exists yet.
- No authentication, authorization, or API key verification is implemented.
- No rate limiting, request-size enforcement, or security headers middleware is configured.
- No HTTPS/TLS termination is configured (local HTTP dev servers only).
- No database persistence or audit logging exists yet.
- No automated leakage or penetration testing has been performed.

## 9. Related Documentation

- [Project Overview](PROJECT_OVERVIEW.md)
- [System Architecture](ARCHITECTURE.md)
- [Evaluation Methodology](EVALUATION.md)
