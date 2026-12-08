---
friendly_name: Controls and reconciliation
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T09:47:14Z
sources:
  - resource: /to-be/transaction-state-model.md
    title: Transaction State Model — records and terminal statuses
  - resource: /to-be/exception-and-recovery.md
    title: Exception and Recovery — failure and reprocessing rules
  - resource: /as-is/data-inputs-outputs.md
    title: Current Data Inputs and Outputs — baseline artifacts
---

# Controls and Reconciliation

## Control totals

Before the daily report is distributed, reconcile the following totals overall and by municipality:

- enabled profiles and scheduled profiles;
- expected municipality/account/period work items;
- attempted transactions and attempt events;
- `Downloaded`, `Not downloaded`, `Skipped`, `Failed`, and `Duplicate prevented` outcomes;
- validated statement files and storage references;
- statement emails sent, failed, or pending;
- database records and report rows; and
- open exceptions carried to the next run.

Any unexplained variance blocks the report from being marked complete and creates a reconciliation exception.

## Control requirements

- No enabled profile without the required client master-list fields.
- No transaction without a run ID, transaction ID, and configuration version.
- No success without a validated file and controlled storage reference.
- No duplicate logical statement identity without an approved replacement/version rule.
- No statement email success without a delivery result.
- No daily report completion while critical transactions are unaccounted for.
- No secret, PIN, password, token, or full sensitive statement content in operational logs.
- No municipality enablement without UAT, security review, and business/technical approval.
- No manual override or forced rerun without actor, reason, and timestamp.

## Reconciliation evidence

Retain the input-population snapshot, transaction ledger, file references, email outcomes, report output, reconciliation result, exception list, and approver/sign-off reference for the approved retention period.

## Operational review

The operations owner reviews the daily control report for missing runs, abnormal volume, portal-specific failure spikes, growing exceptions, duplicate suppression, late delivery, and reconciliation imbalance. The client master list remains the authoritative reference for the expected enabled population.
