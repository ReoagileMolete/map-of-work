---
friendly_name: Log successful download
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T10:59:12Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC009 download logging
---

# Log Successful Invoice Download

**Actor:** Automation runtime.

**Applications:** QA SQL Server, `StatementSummary` table.

**Screens / UI surfaces:** Database operation; exact query or screen is not stated.

**Inputs:** Successful invoice download.

**Outputs:** `StatementSummary` record with Account Number, Municipality, Download Count, and Created Date/Time.

**Decision points:** UAT explicitly validates recording of successful downloads.

**Exceptions noted:** Database write failure and duplicate-record behavior are not detailed.

**Estimated time:** Not stated.
