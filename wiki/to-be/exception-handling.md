---
friendly_name: Exception handling
generated:
  by: business-analysis/1.7.0
  at: 2026-12-01T08:00:44Z
sources:
  - resource: /to-be/transformation-decisions.md
    title: Target Changes — confirmed retry, checkpoint, and partial-run policy
  - resource: /to-be/transaction-state-model.md
    title: Transaction State Model — portal and run outcomes
  - resource: /to-be/process.bpmn
    title: Future BPMN — modeled exception and continuation routes
---

# Exception Handling

## Portal login, search, or invoice retrieval failure

1. Attempt the portal operation.
2. If login/search or retrieval fails, retry once.
3. If the retry succeeds, continue through the normal portal route.
4. If it fails again, record the portal failure and reason, notify Operations/Support, retain the prior checkpoint, mark the run partial, and continue to the next portal.

Retry timing, portal-specific error taxonomy, notification channel and recipients, and final-report fields remain open.

## Database and checkpoint failure

If the database/checkpoint cannot be read or written, record the failure in the run log, retain the affected portal's prior checkpoint, continue other portal work where possible, and finish the run partial. The run-log location and availability under shared infrastructure failure, plus recovery and replay behavior, remain open.

## Daily-report failure

If daily report generation or delivery fails, record the report failure and finish with a partial outcome. The report's contents, recipients, delivery channel, and any notification or retry behavior remain open; no retry is assumed.

## AP delivery and downstream processes

Email delivery of a saved invoice to the dedicated AP mailbox is part of the collection process. Track delivery status separately from collection status; if sending fails, retry the outstanding delivery from the saved invoice, and do not resend a delivery already recorded as sent. A separate mailbox-monitoring bot picks up invoices from AP; its downstream processing is not part of this design.

SAP capture, vendor-master CC/GL allocation, and Rentals Action Center selection remain outside the nightly collection process. Their failures do not control collection completion or checkpoint advancement. The separate SAP handoff's transport, acknowledgment, and failure behavior remain open.

## Invoice delivery and duplicate outcomes

Record invoice email delivery separately from collection status. If an AP email delivery fails, retry the outstanding delivery from the saved invoice; do not resend a delivery already recorded as sent. A duplicate invoice is recorded and linked to the existing file, with no duplicate storage or email forwarding. If the same official document number returns a different PDF, record a possible revision rather than treating it as an identical duplicate. Final matching fields are validated against portal invoice samples.

## Unconfirmed exception cases

Portal account-not-found behavior, malformed or incomplete files, partial multi-invoice retrieval, first-run checkpoint initialization, delivery retry limits/timing, and database recovery remain to be confirmed before implementation detail is finalized. These details are not expanded into unconfirmed routes in the [future process map](process.bpmn).

See [gateway routes](gateways-and-routes.md), [activities](activities.md), and [open questions](../queries/open-questions.md).