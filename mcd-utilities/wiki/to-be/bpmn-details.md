---
friendly_name: BPMN process details
generated:
  by: business-analysis/1.7.0
  at: 2026-11-23T10:58:57Z
---

# Future Process Details

## Objective and scope

The future nightly process checks the five current production portals and 14 CR057 additions for new invoices, downloads newly available invoices, records portal outcomes, and advances a portal checkpoint after a successful download. The 14 additions are enabled together after full-group UAT. Portal onboarding, downstream mailbox monitoring, and SAP capture/CC/GL allocation are outside this process boundary; sending each saved invoice to the AP mailbox is part of the collection workflow and has its own delivery status.

## Start event

The process starts on the nightly schedule at 22:00 Africa/Johannesburg. The schedule's execution configuration is not specified here.

## End events and outcomes

- **Run complete:** portal processing and daily reporting complete without recorded failures.
- **Run complete with partial outcome:** at least one portal, database/checkpoint, or daily-report failure was recorded; processing continues where possible.

A portal-level no-new-invoice outcome is recorded, leaves that portal's checkpoint unchanged, and continues to the next portal. A successful download completes nightly portal work for that invoice and advances its portal checkpoint without waiting for the adjacent SAP process.

## Modeling source

[Open the future process map](process.bpmn). The BPMN model is the source of truth. See [participants and lanes](participants-and-lanes.md) and [events and triggers](events-and-triggers.md) for supporting detail.
