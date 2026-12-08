---
friendly_name: Scheduling and triggers
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T12:41:42Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC001, TC005, TC006, TC011 and TC012
---

# Scheduling and Triggers

**Trigger type:** Time-based nightly schedule.

**Observed trigger surface:** UiPath Orchestrator schedule; there is no manual trigger in the confirmed current process.

**Processing cadence:** The current process starts every night at 22:00 Africa/Johannesburg time and checks the five production-live municipal portals sequentially for invoices uploaded since the previous successful login/checkpoint. The other 14 municipalities in the 19-portal inventory are new automation scope for CR057, not part of the current process. A daily report is generated and emailed for the execution date.

**Checkpoint:** The previous successful login/checkpoint is the comparison boundary. The persistence location, first-run lookback, and behavior after a partial or failed run remain open.

**Invoice availability rule:** An invoice is newly available when its invoice date is after the previous successful login/checkpoint boundary.

**SLA:** Not stated. Production completion deadline and report-distribution deadline are open items.
