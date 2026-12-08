---
friendly_name: Messages and timers
generated:
  by: business-analysis/1.7.0
  at: 2026-11-23T10:58:57Z
sources:
  - resource: /to-be/process.bpmn
    title: Future BPMN — scheduled trigger and support notification
  - resource: /to-be/overview.md
    title: Future-State Overview — schedule, retry, reporting, and handoff boundaries
  - resource: /to-be/personas.md
    title: Future Personas — support and adjacent-process participants
---

# Message and Timer Flows

## Scheduled start

The only confirmed timer is the nightly schedule at 22:00 Africa/Johannesburg. The model represents a daily cycle; exact scheduling configuration, missed-run behavior, and overlap prevention remain to be specified.

## Operations / Support notification

After a portal login/search or invoice-download failure persists after the one permitted retry, the automation records the failure and notifies Operations/Support. The notification supports awareness while the run continues to the next portal. Channel, recipients, message fields, acknowledgment expectation, escalation ownership, and delivery-failure handling are open.

## Adjacent invoice handoff

A successfully downloaded and recorded invoice is handed to the adjacent SAP capture process. This handoff is informational to the nightly process: it does not hold the run or gate portal checkpoint advancement. The transport, precise context payload, receipt acknowledgement, and handoff-failure route remain open.

## Unconfirmed timers and waits

No portal timeout, retry delay, notification acknowledgment deadline, database timeout, report-delivery timeout, or overall run watchdog has been confirmed. The process model does not invent those values or imply a timed escalation. See [open questions](../queries/open-questions.md), [participants and lanes](participants-and-lanes.md), and the [future process map](process.bpmn).
