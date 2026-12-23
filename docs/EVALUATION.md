# Evaluation Methodology

> **Document Status:** Commit 3 — Planned Evaluation Framework. **No benchmark dataset, evaluation scripts, or experimental results exist yet.** All dataset sizes and metrics below are **proposed targets/plans**, not completed findings.

## 1. Objectives

The evaluation framework (Phase 6) will objectively measure how accurately, safely, and efficiently DPDP Shield detects and redacts Indian personal identifiers—without relying on anecdotal examples or real user data.

## 2. Detection Metrics

Entity-level evaluation compares predicted spans `(entity_type, start, end)` against ground-truth annotations on synthetic test cases:

| Metric | Formula | Purpose |
|--------|---------|---------|
| **Precision** | $\text{TP} / (\text{TP} + \text{FP})$ | Measures how many flagged spans are truly sensitive PII (low false alarms). |
| **Recall** | $\text{TP} / (\text{TP} + \text{FN})$ | Measures how much true PII is successfully caught (low missed leakage). |
| **F1-Score** | $2 \cdot (\text{Precision} \cdot \text{Recall}) / (\text{Precision} + \text{Recall})$ | Harmonic mean balancing precision and recall. |
| **False-Positive Rate (FPR)** | $\text{FP} / (\text{FP} + \text{TN})$ | Tracks non-PII (e.g., invoice/order IDs) erroneously flagged as PII. |
| **False-Negative Rate (FNR)** | $\text{FN} / (\text{TP} + \text{FN})$ | Tracks sensitive PII missed by the detector (critical leakage indicator). |

Metrics will be reported both **overall** and **per entity category** (Aadhaar, PAN, phone, email, UPI ID, bank account, IFSC, address).

## 3. Performance & Redaction Metrics

| Metric | Description |
|--------|-------------|
| **Detection Latency** | Per-request execution time across short, medium, and long text payloads (p50, p95, p99). |
| **Processing Throughput** | Requests or kilobytes processed per second under controlled local load. |
| **Redaction Success Rate** | Percentage of ground-truth sensitive spans completely absent from the final sanitized output. |
| **Outbound Leakage Check** | Automated assertion confirming zero unredacted target spans appear in payloads sent to the mock external provider. |

## 4. Proposed Testing Categories

| Category | Focus | Example Challenge |
|----------|-------|-------------------|
| **English** | Standard formal & informal business text | Support tickets, KYC notes, emails, structured fields |
| **Hinglish** | Hindi written in Latin script mixed with English | Informal phrasing like *"mera PAN number hai..."* |
| **Tamil-English (Tanglish)** | Tamil written in Latin script mixed with English | Conversational prompts mixing Tamil words and Indian IDs |
| **Mixed & Informal Text** | Typos, missing spaces, hyphens, unusual punctuation, negative lookalikes | Order IDs/timestamps resembling Aadhaar or phone numbers |

## 5. Proposed Synthetic Dataset Plan

*This dataset has **not** been created yet. It will live under `datasets/raw/` and `datasets/processed/` in Phase 6.*

- **Strictly Fabricated Data:** Every identifier (Aadhaar-like strings, PAN-like codes, phone numbers, UPI handles, account numbers, IFSC codes, addresses) will be programmatically generated or manually invented—never scraped or copied from real individuals.
- **Proposed Initial Size (Target):** Approximately **400–600 annotated samples**, balanced across:
  - Target Indian PII categories (positive cases).
  - Hard-negative distractors (order IDs, tracking numbers, dates, prices, UUIDs).
  - Linguistic subsets: English, Hinglish, Tanglish, and mixed/informal text.
- **Reproducibility:** Track dataset generation scripts and schema versioning inside `evaluation/` without committing real personal data.

## 6. Planned Error Analysis Workflow

1. Run benchmark script against the processed synthetic split.
2. Export per-category confusion counts (`TP`, `FP`, `FN`) and sample mismatch metadata.
3. Categorize errors (format variation, overlap conflict, missing context, code-mixed phrasing).
4. Document changes and re-run evaluation to compare before/after performance without overfitting to single examples.

## 7. Related Documentation

- [Project Overview](PROJECT_OVERVIEW.md)
- [System Architecture](ARCHITECTURE.md)
- [Development Roadmap](ROADMAP.md)
- [Security & Privacy Design](SECURITY.md)
