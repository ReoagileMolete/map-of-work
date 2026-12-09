---
friendly_name: Current process overview
generated:
  by: business-analysis/1.13.81
  at: 2026-12-09T14:22:51Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-municipal-statements-signed.pdf
    title: Change Request Document — current process and CR057 scope
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC003 to TC012
---

# Current Process Overview

## Purpose and outcome

The nightly process checks the five live municipal customer portals for new invoices for McDonald’s South Africa locations. It retrieves and records newly available invoices, emails the PDFs to the configured bot mailbox, and sends a separate daily Finance summary. A separate downstream process takes over after the invoice email handoff. SAP capture and cost-centre/general-ledger (CC/GL) allocation are outside the nightly run. Portal passwords are held in the municipality master Excel file; this process document does not reproduce passwords or detailed login/search instructions. FIRtech Support Desk supports portal access; staff use individual profiles so the audit trail records the individual name. A run may find no new invoices. The other portals in the supplied inventory are expansion scope, not live behavior.

## Current scope

The 19-portal inventory defines the expanded automation scope: the five current production portals plus 14 additional municipalities to be automated under CR057. The five live portals are City of Johannesburg, City of Cape Town, eThekwini Municipality (Durban), City of Tshwane (Pretoria), and Ekurhuleni; the current nightly process checks these five only. The supplied inventory records URLs and high-level statement-access descriptions for all 19: 17 are described as “Download statement,” Polokwane as “View and print / Save as PDF,” and Setsoto as current and historical statement viewing with direct download unconfirmed. The signed CR057/UAT evidence validates the same five-portal baseline. Owners, account mappings, authentication/search rules, test accounts, and portal-specific validation for the 14 new portals remain open in `queries/open-questions.md`.

## Trigger and flow

The process runs automatically every night at 22:00 Africa/Johannesburg time from the configured UiPath Orchestrator schedule; there is no manual trigger. It validates the QA SQL Server connection, loads the five current production portal/account work and the last successful login/checkpoint, and processes portal/account work sequentially. For each portal it logs in and searches for the configured account, then compares invoice dates with the last checkpoint. If a portal attempt cannot log in or retrieve an invoice, the automation retries that portal attempt once; if it still fails, it records the portal failure and reason and continues to the next of the five current portals. The nightly automation retrieves newly available invoices, records successful downloads in `StatementSummary`, and emails the invoice PDFs to the configured bot mailbox. That email is the handoff to a separate downstream process; the nightly run does not perform downstream invoice processing, SAP capture, or CC/GL allocation. The run sends the daily Excel report separately and updates the checkpoint according to the run outcome. The retry delay and exact reason-code fields are not yet specified.

**Evidence for the handoff:** Reoagile Molete clarified on 9 December 2026 that the same process downloads and emails the invoices and that a separate process takes over afterward. The configured bot mailbox is documented by UAT test TC010.

## Process map shape

BPMN model (user choice, 2026-11-20). The model of record is [`process.bpmn`](process.bpmn); it represents the current CR057/UAT flow and its known failure continuation path.

## Known rules

- The process starts every night at 22:00 Africa/Johannesburg time.
- The five existing production-live municipal portals are checked sequentially; 14 additional municipalities are the CR057 automation scope.
- The invoice date is compared with the previous successful login/checkpoint to identify newly uploaded invoices.
- Johannesburg account searches use Account Number and PIN according to the UAT evidence.
- The other portal search rules remain client-master-list inputs where not evidenced.
- A successful invoice download creates a `StatementSummary` record with Account Number, Municipality, Download Count, and Created Date/Time.

## Current pain points and scope tension

The user-confirmed inventory contains five current production portals plus 14 additional portals to automate under CR057. The supplied inventory contains URLs and high-level statement-access descriptions for all 19. The signed CR057/UAT evidence documents the five-portal current baseline; owners, account mappings, authentication/search rules, test accounts, portal-specific configuration, UAT, and production enablement for the 14 new portals remain open.
