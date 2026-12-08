---
friendly_name: Future data objects
generated:
  by: business-analysis/1.7.0
  at: 2026-11-23T20:47:40Z
sources:
  - resource: /to-be/process.bpmn
    title: Future BPMN — portal outcomes, checkpoint routes, and report outcome
  - resource: /to-be/transaction-state-model.md
    title: Transaction State Model — run and portal states
  - resource: /to-be/overview.md
    title: Future-State Overview — scope and adjacent handoff
---

# Future Data Objects

The future process uses seven logical records. SQL Server is the selected register for processing and delivery statuses, and original invoice PDFs are stored in a restricted SharePoint document library; the production SQL instance/schema, library path, and access groups remain open. Microsoft 365 Graph API sends saved invoices to the dedicated AP mailbox and sends Finance a separate collected/outstanding run summary. The separate mailbox-monitoring bot picks up invoices from AP; invoice intake from a Finance mailbox is not part of this process. These are business records, not a final physical schema.

## Run

One Run ID is created each time the automation starts. Capture the source Excel file, target billing period, start and end times, and overall status. The first test is started manually from UiPath Studio; scheduled runs are started through Orchestrator.

## Transaction

One collection request is identified by municipality, account number, and billing period, with a Transaction ID and current status. Read Excel account numbers as text to preserve leading zeros. Reuse the same transaction when the request is retried. One transaction can have multiple statement/invoice documents.

## Statement or invoice

Give each document its own Document ID and link it to the transaction. Capture document type, official municipal document number when available, issue date, and billing period. An account can have multiple invoices within the same month.

## File

For every saved PDF, capture its Document ID, filename, storage link, download time, and file fingerprint so an identical download can be recognised. The collection-complete outcome requires the correct PDF to be saved and linked in its register entry.

## Delivery

Track the file sent, destination mailbox, delivery status, time sent, and email reference when available. If sending fails, retry from the saved file; skip a delivery already recorded as sent. Finance-mailbox source intake, when statements arrive by email, is recorded in the same register but is distinct from sending collected invoices to the dedicated bot mailbox for downstream processing.

## Result

For each attempt, link the Run ID and Transaction ID. Record one of the outcomes: saved, duplicate, possible revision, unavailable, or failed. For a duplicate, link to the existing file; for a failure, record the reason. Track portal availability/retry and last attempt as appropriate. Processing and delivery statuses remain separately traceable.

## Configuration

Maintain each municipality's portal URL, UiPath credential reference, storage location, and destination mailbox. Never store password or OTP values in the record. Portal register values and credential assets are the intended sources; per-municipality login/search/download steps still require confirmation.

## Duplicate identity and SAP handoff

Use municipality, account number, document type, and official document number when available. An identical PDF already saved for that account and billing period can reuse the existing file. If the same document number returns a different PDF, flag a possible revision rather than treating it as an identical duplicate. Finalise matching fields after reviewing sample invoices from each portal. Track SAP allocation handoff separately so its status does not delay statement collection.

Other open details include the final register/database and PDF storage technology, database fields/schema, SharePoint confirmation, file fingerprint method, retention/access policy, and exact mailbox destinations. See [activities](activities.md), [business rules](business-rules.md), and the [future process map](process.bpmn).