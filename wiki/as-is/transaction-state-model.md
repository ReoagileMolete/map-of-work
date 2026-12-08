---
friendly_name: Transaction state model
generated:
  by: business-analysis/1.7.0
  at: 2026-11-23T20:47:40Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-23T10:46:31Z
sources:
  - resource: /to-be/overview.md
    title: Future-State Overview — lifecycle and design principles
  - resource: /to-be/portal-adapter-architecture.md
    title: Portal Adapter Architecture — normalized adapter contract
  - resource: /as-is/data-inputs-outputs.md
    title: Current Data Inputs and Outputs — statement and logging artifacts
---

# Transaction State Model

## Work-item identity

A work item is one approved municipality, account mapping, and requested statement period within a specific run. The final business key must be approved by the client and technical owner; the proposed identity is:

**Portal/Municipality Key + Account Key + Period Start + Period End + Statement Type/Version**

The run ID and transaction ID provide execution traceability but do not replace the logical statement identity.

## Records

### Configuration record

Stores the versioned client-approved portal profile, enablement state, URLs, owners, account/search fields, period rules, download mode, security references, and retry policy.

### Run record

Stores the execution start, end, environment, configuration version, input-population snapshot, overall status, control totals, and report-delivery result.

### Transaction record

Stores the municipality, account reference, requested period, attempt count, timestamps, status, reason code, adapter/configuration version, file reference, notification status, and evidence references.

### Attempt event

Stores each attempt without overwriting previous evidence: attempt number, start/end time, action, result, technical/business classification, retryability, and next action.

### Artifact record

Stores the validated statement file reference, hash where required, file size, validation result, retention classification, and storage location. Sensitive statement contents remain in governed storage, not in operational logs.

## Terminal statuses

Every work item receives one terminal status:

- **Downloaded:** Statement retrieved, validated, persisted, and eligible for delivery.
- **Not downloaded:** Business no-result such as account or statement period unavailable.
- **Skipped:** Work item deliberately excluded by an approved rule, disabled profile, unsupported period, or pre-processing validation.
- **Failed:** Technical or operational failure prevented completion.
- **Duplicate prevented:** Existing logical statement identity prevented an unauthorised duplicate.

Notification status is tracked separately so a downloaded statement is not incorrectly treated as a retrieval failure when email delivery fails.

## Future checkpoint and run-outcome rules

- Checkpoints are maintained per portal. A persistent portal login or retrieval failure retains that portal's prior checkpoint; processing continues to the next portal.
- A portal with no new invoice is recorded as “no new invoice,” keeps its checkpoint unchanged, and does not block other portals.
- A portal's checkpoint advances after a new invoice is successfully downloaded and recorded, or after a confirmed duplicate is recorded. The collection bot sends each new saved invoice by email to the dedicated AP mailbox; the separate mailbox-monitoring bot picks it up for processing. AP delivery has its own status and does not gate portal checkpoint advancement.
- Track the SAP allocation handoff separately from collection and AP delivery. If SAP vendor-master matching fails, the adjacent workflow creates a Rentals-owned Action Center task to select cost centre and GL; after submission, the Rental Team Lead is emailed to update the SAP vendor master with vendor number, selected cost centre, and municipal account number. SAP delay or failure does not gate collection completion.
- A failure in database persistence or daily-report work is recorded; other portals continue and the run ends with a partial outcome.
- If the database is unavailable, record the affected failure in the run log, retain the affected portal checkpoint, continue other portals, and finish partial.
- Daily report failure is recorded as a partial run outcome after portal processing.
- The retry count for a portal login or retrieval failure is one. The retry delay and timeout remain undefined.

## State transition controls

- No transaction may be marked `Downloaded` without a validated file reference.
- No transaction may be marked `Reported` without inclusion in a reconciled daily report.
- Retryable failures create a new attempt event but retain the same transaction identity.
- Forced reruns require actor, reason, timestamp, and replacement relationship.
- A client master-list change creates a new configuration version and does not silently rewrite historical transactions.

## Open design details

Checkpoint storage, first-run lookback, exact success criteria for database persistence, log location/availability during a database outage, report contents and recipients, failure reason fields, retry timing, and recovery/replay ownership remain unresolved.
