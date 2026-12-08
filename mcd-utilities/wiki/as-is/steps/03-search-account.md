---
friendly_name: Search municipal account
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T12:18:17Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC004 and TC007 account search
---

# Search Municipal Account

**Actor:** Automation runtime using the municipal portal.

**Applications:** Each configured municipal customer portal.

**Screens / UI surfaces:** Municipal login and account-search screens; exact labels and navigation are not stated.

**Inputs:** Account Number for all five portals; PIN additionally for Johannesburg.

**Outputs:** Search results for the target municipal account.

**Decision points:** Johannesburg requires Account Number and PIN. The other four documented portals use Account Number only.

**Exceptions noted:** A failed portal login is retried once; if the retry fails, the portal failure and reason are recorded and processing continues to the next portal. Handling of account-not-found and ambiguous search results remains to be confirmed.

**Estimated time:** Not stated.
