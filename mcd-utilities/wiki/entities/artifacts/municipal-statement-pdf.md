---
type: Artifact
friendly_name: Municipal invoice PDF
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T12:41:42Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC005, TC006 and TC010
---

# Municipal Invoice PDF

**Format:** PDF.

**Source system:** Municipal customer portal.

**Producer:** Statement-download step.

**Consumer:** Configured bot mailbox and downstream processing.

**Frequency:** Nightly incremental retrieval across the five existing production-live portals; the 14 other municipalities in the 19-portal inventory are new CR057 automation scope.

**Key fields:** Account Number, Municipality, Invoice Date, filename, and download timestamp are expected process data, but exact PDF validation rules are not stated.
