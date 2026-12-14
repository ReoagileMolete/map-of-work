---
friendly_name: Scheduling and triggers
generated:
  by: business-analysis/1.13.81
  at: 2026-12-09T11:51:02Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC001, TC005, TC006, TC011 and TC012
  - resource: /raw/sources/CR057 Cartographer Answers.xlsx
    title: Project answers — Production schedule and SLA and KPIs
---

# Scheduling and Triggers

**Trigger type:** Time-based nightly schedule.

**Observed trigger surface:** UiPath Orchestrator schedule; there is no manual trigger in the confirmed current process.

**Processing cadence:** The process starts at 22:00 South Africa time every calendar day, including weekends and public holidays, and checks the five currently live municipal portals sequentially for newly available invoices. Additional portals are being added from the municipality inventory. A Finance summary is sent to Rita Sewraj and the FIRtech Support Desk after the run; no fixed completion deadline is set.

**Checkpoint:** The previous successful login/checkpoint is the comparison boundary. The persistence location, first-run lookback, and behavior after a partial or failed run remain open.

**Invoice availability rule:** An invoice is newly available when its invoice date is after the previous successful login/checkpoint boundary.

**SLA:** No fixed run completion time is set. The workbook’s proposed pilot timing is not an approved deadline.
