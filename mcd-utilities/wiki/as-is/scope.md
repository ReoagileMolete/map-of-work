---
friendly_name: Current scope
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T12:41:42Z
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

The current process runs nightly at 22:00 Africa/Johannesburg and checks the five production-live municipal portals: City of Johannesburg, City of Cape Town, eThekwini Municipality (Durban), City of Tshwane (Pretoria), and Ekurhuleni. It processes portal/account work sequentially, compares invoice dates with the previous successful checkpoint, retrieves newly available invoices, logs and emails PDFs, updates the checkpoint according to the run outcome, and generates and distributes the daily report.

## Excluded from the current process; in scope for CR057

The 19-portal inventory contains the five current production portals plus 14 additional municipalities to be automated under the new CR. Those 14 portals are not current-state behavior; portal-specific implementation and enablement belong to the change request. The inventory records their URLs and high-level statement-access descriptions.

## Evidence boundary

The supplied CR057 and UAT documents confirm the five-portal test baseline and passed UAT outcomes. The user-supplied inventory records all 19 URLs and access descriptions; Polokwane is described as view/print/save as PDF, and Setsoto as current and historical statement viewing with direct download unconfirmed. Portal owners, account mappings, authentication/search rules, test accounts, the exact retry delay/reason-code fields, checkpoint persistence and partial-run behavior, volume, SLA, and retention rules remain open.
