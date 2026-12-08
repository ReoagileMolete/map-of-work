---
friendly_name: Portal adapter architecture
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T10:18:39Z
sources:
  - resource: /to-be/overview.md
    title: Future-State Overview — adapter boundary and principles
  - resource: /as-is/data-inputs-outputs.md
    title: Current Data Inputs and Outputs — statement, logging, and reporting artifacts
  - resource: /process-knowledge.md
    title: Process knowledge — TO-BE portal adapter patterns
---

# Portal Adapter Architecture

## Common orchestration responsibilities

The common process should own:

- schedule and run launch;
- loading only enabled profiles;
- creating the input-population snapshot;
- creating run and transaction identifiers;
- iterating approved municipality/account/period work items;
- applying bounded retry and idempotency rules;
- persisting normalized statuses and reason codes;
- storing validated file references;
- sending statements and the daily report;
- reconciling control totals; and
- routing exceptions and producing operational metrics.

## Municipality adapter responsibilities

A municipality adapter or equivalent bounded component should own only the portal-specific interaction:

- opening the approved portal URL;
- completing the configured authentication handoff;
- entering the configured account-search fields;
- interpreting account and site results;
- selecting the requested statement period;
- interpreting statement availability;
- initiating direct download or approved print-to-PDF;
- returning normalized metadata and typed failures; and
- capturing only approved evidence needed for audit or recovery.

An adapter must not write arbitrary success records, bypass profile enablement, or decide a different statement period without the common process applying the approved business rules.

## Normalized adapter contract

Each adapter should accept a transaction context containing a run ID, transaction ID, municipality profile version, account mapping reference, requested statement period, and approved operation mode. It should return one normalized response containing:

- account and site match result;
- requested and actual statement period;
- availability result;
- download result;
- file reference and validation result;
- portal response metadata where permitted; and
- typed reason code and retryability when unsuccessful.

The common process converts this response into the transaction state model and controls downstream persistence and delivery.

## Configuration versus code

Use configuration for URLs, field mappings, period rules, download mode, enablement, timeout, retry, and reason-code mappings when the difference is declarative. Use a versioned adapter only for genuine behavior differences that cannot be expressed safely through configuration. Version configuration and adapters independently, record compatibility, and regression-test the five baseline portals after shared-component changes.

## Integration boundary

The intended integration set is client-independent and remains subject to technical approval:

- UiPath Assistant/Orchestrator for launch, scheduling, assets, runtime, and monitoring;
- browser/UI automation or an approved API call inside each portal adapter;
- approved secure credential storage for passwords, PINs, tokens, and other secrets;
- database persistence for run, transaction, result, and reconciliation records;
- governed file storage for validated statement PDFs and evidence references;
- bot mailbox and approved reporting recipients for delivery; and
- operational alerting or human work queue for exceptions requiring intervention.

No portal URL, API, owner, account mapping, or credential reference is confirmed until the client master list and technical approvals are received.
