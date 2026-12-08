---
friendly_name: Load and select work
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T12:41:42Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC003 municipality processing
---

# Load and Select Work

**Actor:** Automation runtime.

**Applications:** Configured municipality data and process configuration; exact storage is not stated.

**Screens / UI surfaces:** Configuration surface is not stated.

**Inputs:** The five existing production portal profiles, configured account data, and the previous successful login/checkpoint. The other 14 portals in the wider 19-portal inventory are new CR057 scope.

**Outputs:** Sequential portal/account work items with an incremental invoice-date comparison boundary.

**Decision points:** Portals are processed one after another; the process uses the previous successful login/checkpoint to identify invoices uploaded after that boundary.

**Exceptions noted:** Missing or invalid configuration, missing checkpoint, and checkpoint recovery handling are not stated.

**Estimated time:** Not stated.
