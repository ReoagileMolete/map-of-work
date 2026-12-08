---
friendly_name: Launch and validate
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T10:59:12Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC001 and TC002
---

# Launch and Validate

**Actor:** UiPath Assistant/Orchestrator and automation runtime.

**Applications:** UiPath Assistant/Orchestrator; QA SQL Server.

**Screens / UI surfaces:** Launch surface is named; database screen/query is not stated.

**Inputs:** Nightly Orchestrator schedule at 22:00 Africa/Johannesburg time, QA SQL Server connection details, and the configured execution environment.

**Outputs:** Scheduled run started and validated database connection.

**Decision points:** The process starts automatically every night at 22:00 Africa/Johannesburg time; it proceeds only when the database connection is established.

**Exceptions noted:** Schedule trigger failure, runtime startup failure, or database validation failure handling is not fully stated.

**Estimated time:** Not stated.
