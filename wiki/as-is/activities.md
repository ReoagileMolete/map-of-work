---
friendly_name: Future activities
generated:
  by: business-analysis/1.7.0
  at: 2026-11-23T20:47:40Z
sources:
  - resource: /to-be/process.bpmn
    title: Future BPMN — nightly portal tasks and outcomes
  - resource: /to-be/overview.md
    title: Future-State Overview — scope, checkpoint, and adjacent-process boundary
  - resource: /as-is/overview.md
    title: Current Process Overview — known systems and current nightly work
---

# Future Activities

The activities below follow the [future process map](process.bpmn). They describe business behavior; the register and repository products, interfaces, and detailed portal mechanics remain open unless explicitly confirmed.

## Start a run and read the account workbook

**Owner:** Orchestration lane. **Systems:** UiPath Studio for the first manual test; Orchestrator for scheduled runs; Excel workbook as input. **Input:** source workbook and target billing period. **Output:** Run record with Run ID, workbook reference, billing period, start/end times, and overall status; eligible municipality/account transactions. Read account numbers as text to preserve leading zeros. Create/reuse one Transaction per municipality + account number + billing period, including when retried. The 14 CR057 additions remain enabled together only after full-group UAT.

## Check the register and select the collection route

**Owner:** Tracking/storage lane with orchestration. **Input:** transaction key and municipality configuration. **Output:** current collection status and route. Check the register before another download. A matching saved item prevents duplicate storage; a delivery already recorded as sent is not resent. SharePoint list and restricted SharePoint library are proposals pending confirmation.

## Obtain portal access and handle OTP

**Owner:** Portals and credentials lane. **Input:** municipality URL from the portal register and UiPath credential-asset reference. **Output:** authenticated portal session or recorded access outcome. Where a portal requires OTP, pause for an authorised user to enter it, then resume. Do not record the OTP. Confirm login and download steps for each municipality; authorised-user identity capture and OTP timeout policy remain open.

## Search, generate, and download the statement

**Owner:** Portals and credentials lane. **Input:** municipality, account number, billing period, and portal-specific search criteria. **Output:** one or more statement/invoice documents linked to the transaction. An account may have multiple invoices in one billing period. Validate the document against the municipality, account, and period before collection completion. Exact per-portal search criteria, issue-date handling, and document matching fields are open pending sample-invoice review.

## Check for duplicates or possible revisions

**Owner:** Tracking/storage lane. **Input:** statement identity and file fingerprint. **Output:** saved, duplicate, or possible-revision result. The matching basis is municipality, account, document type, and official document number when available. An identical PDF already saved for the account and period may reuse the existing file; a different PDF with the same document number is a possible revision. Record the result and link a duplicate to its existing file. Final matching fields are to be set after reviewing sample invoices from each portal.

## Save and link the correct PDF

**Owner:** Tracking/storage lane. **Input:** validated non-duplicate PDF. **Output:** File record linked to its Document ID, with filename, storage link, download time, and file fingerprint; register entry linked to the transaction. Collection is complete only when the correct PDF is saved and linked. Track collection status, last attempt, and failure reason. Proposed SharePoint technologies remain unconfirmed.

## Deliver the saved invoice to AP and hand off to the mailbox-monitoring bot

**Owner:** Collection bot in the tracking/storage/email/reporting lane, followed by a separate mailbox-monitoring bot. **Input:** correctly validated and saved PDF, linked to its document and transaction records, plus the configured AP email address. **Output:** Delivery record with file, destination, status, sent time, and email reference when available; the second bot detects the message and picks up the invoice for processing. This is an automated bot-to-bot handoff, not a manual step. Retry an outstanding email delivery from the saved file; skip a delivery already recorded as sent. The AP address, recipient contract, and second bot's processing contract remain open.

## Send the Finance run summary

**Owner:** Tracking/storage/email/reporting lane; Rita Sewraj is the Finance reporting owner. After each run, send Finance the collected/outstanding invoice summary using Microsoft 365 Graph API. This report is separate from sending individual saved invoices to the dedicated AP mailbox for the separate mailbox-monitoring bot. Finance recipient identities and Graph permissions remain open. Invoice intake from a Finance mailbox is not part of this confirmed collection design.

## Record each attempt, report results, and route technical failures

**Owner:** Tracking/storage/email/reporting lane with orchestration. **Input:** run, transaction, document, file, delivery, and configuration outcomes. **Output:** Result record per attempt (Run ID and Transaction ID, outcome saved/duplicate/possible revision/unavailable/failed, and reason when failed), updated statuses, Finance summary of collected and outstanding statements after each run, and technical-failure route to Automation Support. Mailbox addresses, recipients, and failure-notification channel remain open.

## Track SAP allocation handoff separately

**Owner:** Orchestration and the separate SAP allocation process. **Input:** correctly saved and linked PDF and the agreed allocation context. **Output:** separate SAP handoff status/reference. Collection and AP email delivery to the separate mailbox-monitoring bot are not held by SAP delay or failure. The SAP recipient, handoff fields, and transport remain open; SAP capture and CC/GL allocation remain outside the collection workflow.

See [participants and lanes](participants-and-lanes.md), [gateway routes](gateways-and-routes.md), [data objects](data-objects.md), and [exception handling](exception-handling.md).