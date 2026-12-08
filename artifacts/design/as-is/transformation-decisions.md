---
friendly_name: Target changes
generated:
  by: business-analysis/1.7.0
  at: 2026-11-23T14:30:50Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-23T10:46:31Z
---

# Proposed Changes from Today's Process

## Scope and release boundary

**Current process:** The nightly process covers five production-live portals.

**Proposed target change:** Include the 14 additional portals in the new automation scope, making 19 portals in the future nightly run. This map covers nightly processing only; onboarding activities are outside its boundary. Enable the 14 new portals together only after the full group passes UAT.

**User decision:** Confirmed by the user.

**Notes:** Portal-specific authentication, search rules, and exact success criteria remain open.

## Participants, orchestration, and handoffs

**Current process:** Existing processing is automated across five current portals, with database and notification/reporting systems involved.

**Proposed target change:** Retain three lanes: (1) orchestration, with a UiPath Studio workflow manually started for the first test and coordinated/scheduled through Orchestrator thereafter; (2) portals and credentials, using municipality URLs from the portal register and UiPath credential assets, with a pause for an authorised user to enter OTP when needed; and (3) tracking, storage, email, and reporting. The collection bot sends each correctly saved invoice to the AP email address, and a separate bot monitors that mailbox and picks up the invoice for processing. On portal unavailability, retry once and then record the outcome and move to the next account.

**User decision:** Three lanes and Orchestrator coordination confirmed by the user on 23 November 2026; AP mailbox delivery and separate bot monitoring clarified by the user.

**Notes:** Confirm per-municipality login/download steps, OTP pause/resume method, AP mailbox address and second bot's processing contract. No Maestro coordinator. SharePoint list and restricted SharePoint document library are proposed, not confirmed.

## Tracking, storage, email, and reporting

**Current process:** The existing nightly process uses a database and reporting/email components; the target register and document repository are not selected.

**Proposed target change:** Maintain a register with collection status, last attempt, failure reason, and saved-PDF link, and check it before downloading again. The collection bot sends a correctly saved invoice to the AP email address, where a separate bot monitors the mailbox and picks up the invoice for processing. Track this delivery separately and retry a failed email from the saved file; do not resend one recorded as sent. After each run, send Finance a separate collected/outstanding summary and route technical failures to Automation Support.

**User decision:** The AP mailbox handoff to a separate monitoring bot and separate Finance run summary were clarified by the user.

**Notes:** Confirm AP email address and second bot's processing contract, Finance summary recipients, technical-failure channel/recipients, and whether proposed SharePoint list/library are approved. Any Finance-mailbox intake is a distinct route; do not conflate it with AP delivery.

## Portal availability decision and continuation

**Current process:** Portal login or invoice-retrieval failures may be retried once; persistent failures are recorded and processing continues.

**Proposed target change:** Model portal availability as an explicit yes/no decision. If available, proceed to account search. If unavailable, take a separate retry-once route; after the retry, a yes result resumes processing and a no result records the failure and moves to the next account. Do not show retry as routine work for every account.

**User decision:** Confirmed by the user on 23 November 2026.

**Notes:** Retry delay, portal-unavailable detection, reason fields, and any persistent-failure notification details remain open. No retry is added to other error types by this decision.

## Workbook-driven account processing

**Current process:** Current portal work is configured for five live portals; current account-source contract is not fully specified in the baseline.

**Proposed target change:** Read required account numbers and portal assignments from the Excel workbook. For each account, enter the required portal search criteria, search for and generate the invoice, then download it.

**User decision:** Confirmed by the user on 23 November 2026.

**Notes:** Workbook path, sheet/column names, row eligibility, and per-portal search criteria remain open.

## Duplicate handling and downstream delivery

**Current process:** Future duplicate validation, duplicate storage prevention, and duplicate email prevention were not fully specified.

**Proposed target change:** Validate each downloaded invoice against previously downloaded statements. A duplicate is not stored or forwarded again; record the duplicate result and advance its account/portal checkpoint so the same invoice is not fetched again. For a non-duplicate, store the invoice, email it as an attachment to the dedicated bot mailbox, make it available to downstream automations, and update database status and file reference for monitoring/audit. Track any earlier failed delivery separately against its saved file; retry from that file without another portal download.

**User decision:** Confirmed by the user on 23 November 2026; duplicate-result checkpoint advancement was explicitly confirmed.

**Notes:** The exact duplicate identity/matching key, storage location, mailbox address, database fields, and downstream consumption contract remain open. One account may have several valid invoices in one billing period, so invoice-level identity is required.

## Transaction records, outcomes, and checkpointing

**Current process:** The prior design used per-portal checkpoints and did not define the complete account-period transaction and document record model.

**Proposed target change:** Track one transaction by municipality, account number, and billing period; preserve leading zeroes by reading account numbers as text and reuse the transaction when retried. Link each attempt result to its Run ID and Transaction ID. Persist transaction outcome, file reference, and delivery status in the database before advancing the checkpoint. On a confirmed duplicate, record the result and link the existing file; skip repeat storage and email forwarding, save the checkpoint, and continue. If the portal remains unavailable after its one retry, record both attempts, leave that account outstanding for follow-up, and continue to the next account.

**User decision:** Confirmed by the user on 23 November 2026.

**Notes:** Record the seven logical records Run, Transaction, Statement/Invoice, File, Delivery, Result, and Configuration as defined in `data-objects.md`. Database/storage interfaces and the outstanding-item owner remain open. Enablement requires testing a successful download, a portal outage, and a repeat invoice; the duplicate test must create no additional file or email.

## Portal access and exception boundary

**Current process:** Portal-specific access and retry behavior were not fully described.

**Proposed target change:** Use the municipality URL in the portal register and retrieve login credentials through a UiPath credential asset. Where OTP is required, pause for an authorised user to enter it. A portal-unavailable decision branches to one retry; if still unavailable, record the attempt outcomes and continue to the next account. Do not extend this retry rule to other error types without confirmation.

**User decision:** Confirmed by the user on 23 November 2026.

**Notes:** Municipality-specific login/search/download steps and OTP pause/resume mechanics remain open and must be verified against each portal.

## Per-portal checkpoint handling

**Current process:** The nightly portal process checks daily for new invoices; SAP capture/allocation and AP email are adjacent.

**Proposed target change:** Retain the checkpoint for a portal-unavailable result after its single retry. Advance after successful non-duplicate processing or after a duplicate is detected and recorded, so the same invoice is not reprocessed. The checkpoint does not wait for SAP capture, manual CC/GL allocation, or AP email.

**User decision:** Confirmed by the user.

**Notes:** Checkpoint storage remains open. If checkpoint persistence fails, record it in the run log, retain the prior checkpoint, continue processing, and finish partial.

## Adjacent SAP capture and allocation

**Current process:** SAP vendor-master lookup determines cost-centre/GL allocation; no match raises a business exception. AP email is sent only after a person manually inputs the CC and GL allocation.

**Proposed target change:** Keep the allocation workflow adjacent to the nightly portal process. Show only a handoff of the downloaded invoice on the nightly map. In the adjacent flow, if vendor-master matching fails, create an Action Center task for Rentals to select CC and GL; after submission, email the Rental Team Lead asking for the vendor-master update. Include vendor number, selected cost centre, and municipal account number in that email.

**User decision:** Confirmed by the user. The adjacent workflow is explicitly outside the nightly process map; invoice handoff does not delay nightly checkpoint advancement.

**Notes:** Exact Action Center fields, task failure handling, and confirmation that SAP master-data was updated remain open.

## No new invoice

**Current process:** The current process compares invoice dates with a prior checkpoint and selects newly available invoices.

**Proposed target change:** If no new invoice is available for a portal, record “no new invoice,” leave that portal's checkpoint unchanged, and continue to the next portal.

**User decision:** Confirmed by the user.

**Notes:** None.

## Run-level outcomes and downstream failures

**Current process:** The established map is the five-portal baseline.

**Proposed target change:** If database persistence or daily report work fails, record the affected failure, continue processing other portals, and finish with a partial outcome. If the database is unavailable, use the run log to record the failure, retain the affected portal checkpoint, continue other portals, and finish partial.

**User decision:** Confirmed by the user.

**Notes:** AP email is part of the adjacent SAP-capture process, not the nightly portal process, and AP email failure does not govern the nightly checkpoint. A daily report generation or delivery failure results in partial completion. The database run-log fallback is confirmed; exact log location/availability and recovery policy remain open.