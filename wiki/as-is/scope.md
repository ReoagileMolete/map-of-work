---
friendly_name: Current scope
generated:
  by: business-analysis/1.13.81
  at: 2026-12-09T14:22:51Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-municipal-statements-signed.pdf
    title: Change Request Document — named municipal portal scope
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — municipality processing and portal validation
---

# Current Scope

## Included

The current process runs nightly at 22:00 Africa/Johannesburg and checks the five production-live municipal portals: City of Johannesburg, City of Cape Town, eThekwini Municipality (Durban), City of Tshwane (Pretoria), and Ekurhuleni. It processes portal/account work sequentially, compares invoice dates with the previous successful checkpoint, and downloads and logs newly available invoices. The same nightly automation emails the invoice PDFs to the configured bot mailbox and sends the daily report separately. It updates the checkpoint according to the run outcome.

## Downstream work outside the current process

A separate process takes over after the invoice PDFs are emailed. Downstream invoice processing, including SAP capture and CC/GL allocation, is outside the nightly run. Reoagile Molete confirmed this boundary on 9 December 2026; UAT test TC010 documents delivery to the configured bot mailbox.

## Excluded from the current process; in scope for CR057

The supplied inventory identifies five portals already live and additional municipalities to be added. The five live portals remain the current-process baseline; the additional inventory entries are new portal scope, not current live behavior. Portal passwords are held in the municipality master Excel files; this process document does not reproduce passwords or detailed login/search instructions. FIRtech Support Desk supports portal access, and staff members use their own profiles so the portal audit trail reflects the individual name.

## Evidence boundary

The supplied CR057 and UAT documents confirm the five-portal test baseline and passed UAT outcomes. The user-supplied inventory records all 19 URLs and access descriptions; Polokwane is described as view/print/save as PDF, and Setsoto as current and historical statement viewing with direct download unconfirmed. Portal owners, account mappings, authentication/search rules, test accounts, the exact retry delay/reason-code fields, checkpoint persistence and partial-run behavior, volume, SLA, and retention rules remain open.
