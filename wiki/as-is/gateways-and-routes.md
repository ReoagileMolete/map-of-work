---
friendly_name: Gateways and routes
generated:
  by: business-analysis/1.7.0
  at: 2026-11-23T10:58:57Z
sources:
  - resource: /to-be/process.bpmn
    title: Future BPMN — gateways and sequence-flow routes
  - resource: /to-be/overview.md
    title: Future-State Overview — confirmed routes and outcomes
  - resource: /to-be/transformation-decisions.md
    title: Target Changes — user-confirmed checkpoint and failure rules
---

# Gateways and Routes

The [future BPMN map](process.bpmn) is the route source of truth. Portal work is sequential and independent at checkpoint level; a failure for one portal does not block other portals.

## Portal selection

**Gateway:** Portal work remains? A yes route selects the next enabled portal; a no route proceeds to daily reporting.

## Checkpoint read and login/search

The selected portal checkpoint is read before comparison. If unavailable, the database failure is logged in the run log, the affected checkpoint is retained, the run is marked partial, and processing continues where possible. If login/search succeeds, compare invoice dates with the portal checkpoint. If it fails, retry once; a second failure is logged, Operations/Support is notified, the prior checkpoint is retained, and the run continues.

## New-invoice decision and download

If no invoice is newer than the checkpoint, record no new invoice, leave the checkpoint unchanged, and continue. If a new invoice is available, download it. A failed first download is retried once. If retry fails, log/notify the persistent portal failure, retain the prior checkpoint, mark the run partial, and continue.

A successful download is recorded before the checkpoint is advanced. If the download record cannot be saved, treat it as a database failure, retain the prior checkpoint, continue where possible, and finish partial. If the record saves, advance that portal's checkpoint. If the checkpoint write fails, record the database failure, retain the prior checkpoint, continue, and finish partial. The adjacent SAP capture/allocation/AP process is not a gateway or nightly completion condition.

## Run completion

After all enabled portal work, generate and send the daily report. If report work fails, record the failure and end partial. If it succeeds, route to complete when no failures were recorded and to partial when any portal or database failure was recorded.

See [future process details](bpmn-details.md), [activities](activities.md), and [exception handling](exception-handling.md).