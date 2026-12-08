---
friendly_name: Generate daily report
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T10:59:12Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC011 daily report generation
---

# Generate Daily Report

**Actor:** Automation runtime.

**Applications:** Reporting or Excel-generation capability and StatementSummary/process results.

**Screens / UI surfaces:** Excel report output; exact generation method is not stated.

**Inputs:** Completed execution results for the processing date.

**Outputs:** Daily Municipality Invoice Download Report in Excel format.

**Decision points:** The report distinguishes downloaded and not-downloaded accounts/invoices.

**Exceptions noted:** Report generation failure and count reconciliation rules are not detailed.

**Estimated time:** Not stated.
