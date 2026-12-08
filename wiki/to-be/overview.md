---
friendly_name: Future-state overview
generated:
  by: business-analysis/1.7.0
  at: 2026-12-01T14:16:12Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-23T10:46:31Z
sources:
  - resource: /as-is/overview.md
    title: Current Process Overview — CR057/UAT baseline
  - resource: /to-be/seeds.md
    title: Future Expansion Seeds — candidate municipalities and portal variation
  - resource: /process-knowledge.md
    title: Process knowledge — TO-BE portal onboarding and delivery patterns
---

# Future-State Overview

## Objective

The future collection workflow processes each statement request by municipality, account number, and billing period. It retrieves the municipality URL from the portal register, uses a UiPath credential asset, downloads and validates the correct PDF, checks for an existing record, and updates processing and delivery status with a link to the saved PDF. [Open the future process map](process.bpmn); `process.bpmn` is the source of truth for the model.

## Future-state boundary

The workflow keeps three agreed lanes: Orchestrator-coordinated workflow; portals and credentials; tracking, storage, email, and reporting. The first test starts manually from UiPath Studio; later scheduled runs use Orchestrator. Where a portal requires OTP, the process pauses for an authorised user to enter it. The future register is SQL Server, and saved invoice PDFs are held in a restricted SharePoint document library; the production SQL instance/schema, SharePoint site/library path, and access groups remain to be confirmed. Microsoft 365 Graph API is the selected email channel for invoice delivery to AP and the separate Finance run summary; mailbox identities, recipients, and required permissions remain open. Once the correct PDF is saved and linked to its register entry, the collection bot emails the invoice to the AP email address; a separate bot monitors that mailbox and picks the invoice up for processing. This handoff is automated, not manual. SAP handoff is tracked separately and does not delay collection completion. The five current portals remain the baseline; 14 CR057 additions are enabled together only after full-group UAT.

The collection bot sends each correct saved invoice to the dedicated AP mailbox for the separate mailbox-monitoring bot; Microsoft 365 Graph API also sends Finance a separate post-run summary of collected and outstanding invoices. AP delivery is part of the collection design and has a separate delivery status; mailbox monitoring and pickup remain a downstream dependency. The AP mailbox identity, recipients, Graph permissions, and second bot's processing contract remain open. Finance-mailbox invoice intake is not included in the confirmed collection design.

## Design status

For each municipality/account/billing-period transaction, check the register before downloading again. A saved file and a prior sent-delivery record prevent duplicate storage or forwarding. A statement outcome may be saved, duplicate, possible revision, unavailable, or failed. Use municipality, account number, document type, and official document number where available to identify a duplicate; an identical PDF for the account and period may reuse its existing file, while a changed PDF with the same document number is flagged as a possible revision. Final matching fields depend on samples from each portal. One account can have several invoices in a billing period.

If portal availability is false, follow a separate one-time retry branch; if still unavailable, record the reason and continue to the next account. An OTP-required route pauses for authorised-user action. Collection is complete when the correct PDF is saved and its link is recorded; SAP handoff status remains separate. Keep run, transaction, document, file, delivery, attempt-result, and municipality configuration records; processing and delivery statuses belong in the selected SQL Server register and link to PDFs in the selected restricted SharePoint document library. The production SQL instance/schema, SharePoint site/library path, and access groups remain to be confirmed.

## Operating outline

1. Start the first test manually from UiPath Studio; for scheduled operation, Orchestrator starts the run and records the source Excel file and target billing period.
2. Read account numbers as text to preserve leading zeros. Reuse the same transaction on retry, keyed by municipality, account number, and billing period; select the municipality URL and credential reference from the portal register/configuration.
3. Check the register for the transaction/document before retrieval. If present, record the outcome and link to the existing file rather than downloading or delivering it again.
4. Access the portal and enter portal-specific search criteria. If OTP is required, pause until the authorised user enters it; do not log the OTP.
5. Check portal availability. If unavailable, retry once; if it remains unavailable, record the failed/unavailable result and move to the next account. If available, search, generate, and download the invoice for the requested billing period.
6. Validate the PDF and its municipality, account, period, and document identity. Record saved, duplicate, possible revision, unavailable, or failed for the attempt; retain a failure reason and link a duplicate to its existing file.
7. Save a new correct PDF, link it to its document and transaction records, update collection status, and send it to the dedicated bot mailbox. Track each delivery separately; retry an outstanding delivery from the saved file and skip deliveries already recorded as sent.
8. Do not monitor or ingest invoices from a Finance mailbox; the collection bot sends saved portal invoices to AP, while the separate Finance summary is sent after each run. Route technical failures to Automation Support.
9. Track the SAP handoff separately. Continue through all account transactions and close the run with its overall status.

The orchestration hand-off question (whether Maestro is needed between the three lanes), exact portal login/search/download steps for each municipality, OTP interaction mechanism, mailbox address/recipients, SAP handoff recipient/fields/transport, duplicate-match fields, and final register/storage technology remain open. SAP handoff must not hold up a correct PDF already saved and linked.

## Related design pages

- [Portal onboarding](portal-onboarding.md) — outside the nightly process-map boundary
- [Portal adapter architecture](portal-adapter-architecture.md)
- [Transaction state model](transaction-state-model.md)
- [Exception and recovery](exception-and-recovery.md)
- [Controls and reconciliation](controls-and-reconciliation.md)
- [KPIs and monitoring](kpis-and-monitoring.md)
- [Future personas](personas.md)
- [Proposed target changes](transformation-decisions.md)
