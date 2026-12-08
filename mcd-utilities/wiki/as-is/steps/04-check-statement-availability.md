---
friendly_name: Check statement availability
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T10:59:12Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC005, TC006 and TC008 statement availability
---

# Check Invoice Availability

**Actor:** Automation runtime using the municipal portal.

**Applications:** Municipal customer portal.

**Screens / UI surfaces:** Account statement list or equivalent; exact portal-specific screen names are not stated.

**Inputs:** Valid account search result and previous successful login/checkpoint.

**Outputs:** Invoice with an invoice date after the checkpoint selected for download, or a no-new-invoice/not-downloaded outcome.

**Decision points:** The process compares the portal invoice date with the previous successful login/checkpoint and selects only invoices uploaded after that boundary.

**Exceptions noted:** Missing checkpoint, late-posted invoice, duplicate availability, and unavailable invoice handling are not detailed.

**Estimated time:** Not stated.
