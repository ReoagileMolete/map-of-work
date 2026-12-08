---
friendly_name: Events and triggers
generated:
  by: business-analysis/1.7.0
  at: 2026-11-23T10:58:57Z
sources:
  - resource: /to-be/process.bpmn
    title: Future BPMN — scheduled start and terminal outcomes
  - resource: /to-be/overview.md
    title: Future-State Overview — nightly schedule and run outcomes
  - resource: /as-is/overview.md
    title: Current Process Overview — existing nightly schedule baseline
---

# Events and Triggers

## Start event

The process starts on the nightly schedule at 22:00 Africa/Johannesburg. The current process uses an UiPath Orchestrator schedule; exact future scheduling configuration and missed-run handling remain open.

## Portal-level outcomes

For each portal, the process records one of the operational outcomes represented by the future map:

- A new invoice is downloaded; the portal checkpoint advances after the download and successful outcome record.
- No new invoice is available; the outcome is recorded and the checkpoint remains unchanged.
- A login/search or download failure persists after one retry; the failure is recorded, Operations/Support is notified, the prior checkpoint remains, and the run continues.
- A checkpoint or database operation fails; the failure is recorded in the run log, the affected checkpoint remains, other portal work continues where possible, and the overall run is partial.

## Run-level end events

- **Run complete:** portal work and the daily report complete with no recorded failures.
- **Run complete with partial outcome:** one or more portal, database/checkpoint, or reporting failures have been recorded. The run ends partial after remaining work/reporting where possible.

No timer, timeout, escalation deadline, or notification acknowledgment event beyond the nightly schedule is confirmed. Related detail: [message and timer flows](message-and-timer-flows.md), [gateway routes](gateways-and-routes.md), and [future BPMN map](process.bpmn).
