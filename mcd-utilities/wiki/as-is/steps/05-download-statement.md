---
friendly_name: Download statement
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T12:18:17Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC005 and TC006 statement download
---

# Download Invoice

**Actor:** Automation runtime using the municipal portal.

**Applications:** Municipal customer portal and local download destination, not otherwise specified.

**Screens / UI surfaces:** Statement download control; exact labels are not stated.

**Inputs:** Selected newly uploaded invoice.

**Outputs:** Downloaded municipal invoice PDF.

**Decision points:** The invoice date must be after the previous successful login/checkpoint.

**Exceptions noted:** A failed portal invoice-retrieval attempt is retried once; if it still fails, the portal failure and reason are recorded and processing continues to the next portal. Retry delay, PDF validation, duplicate-file, corrupt-file, and wrong-invoice handling remain unspecified.

**Estimated time:** Not stated.
