---
friendly_name: Open questions
generated:
  by: business-analysis/1.7.0
  at: 2026-12-01T14:16:12Z
sources:
  - resource: /raw/cr057-municipal-statements-signed.pdf
    title: Change Request Document — scope and implementation requirements
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — current evidence and outcomes
---

# Open Questions and Assumptions

## Scope and assumptions

- **Safe assumption:** The five municipalities named in CR057/UAT are the current documented baseline because they are explicitly listed in the signed requirements and UAT scope. Impact: the future design must not silently treat the user’s additional municipality list as already implemented.
- **Safe assumption:** The bot processes municipalities sequentially because UAT explicitly tests sequential processing. Impact: portal expansion should preserve or deliberately revisit this behavior.

## Open gaps

- **Confirmed by user:** The current 22:00 Africa/Johannesburg process checks five production-live portals—City of Johannesburg, City of Cape Town, eThekwini Municipality (Durban), City of Tshwane (Pretoria), and Ekurhuleni. The other 14 in the 19-portal inventory are the new automation scope for CR057, not current-process behavior. URLs and high-level access descriptions are in `as-is/portal-inventory.md`.
- **Future checkpoint and delivery boundary confirmed:** retain the prior checkpoint for each failed portal; advance successful portals individually after a new invoice is downloaded and recorded. The collection bot emails each correct saved invoice to the dedicated AP mailbox and tracks delivery separately; AP mailbox monitoring/pickup and SAP allocation remain downstream and do not gate collection completion or checkpoint advancement. SQL Server is the selected register and restricted SharePoint document library the selected PDF store; confirm physical paths/schema, access groups, and first-run lookback.
- Remaining client master-list details for all 19 portals are owners, McDonald’s site/account mappings, authentication/search rules, secure credential references, test accounts, environments, and approved profile details. The exact login/search workflow and portal-specific UAT validation remain open.
- **Open client action — owner: Reoagile Molete/client:** Complete the approved portal master list with municipality and portal owners, McDonald’s site/account mappings, authentication/search rules, secure credential references, statement-period rules, test accounts, and profile approvals. The user has already supplied all 19 URLs and high-level access descriptions; portal-specific validation and further production enablement remain pending until the required details and approvals are available.
- **Ownership assigned by the user:** Rita Sewraj and Fundile Mgijima are joint process/business owners and UAT validators; Rita owns portal/profile configuration and Finance reporting; FIRtech Support Desk owns automation operations; McDonald’s IT Team owns the AP mailbox; FIRtech owns the data/register; FIRtech and McDonald’s jointly own security/credentials; Amanda Ramosepele owns the separate SAP allocation handoff; Rentals validates tasks requiring validation. The broader UAT assignment beyond Rentals task validation remains unclear. Finance report recipients, named OTP users, and alert routing remain to be confirmed.
- Confirm production schedule, volume, peaks, cycle time, SLA, backlog, retry policy, and partial-run behavior.
- Confirm PDF validation, duplicate prevention, retention, privacy classification, and credential/logging controls.
- **Confirmed by user:** A portal attempt that cannot log in or retrieve an invoice is retried once; if it still fails, the portal failure and reason are recorded and processing continues to the next portal. Retry delay, exact reason-code/detail fields, and how portal failures appear in the final report remain open. Database and email/report failure handling also remains open.
- Confirm which of the user-listed municipalities have a supported direct download, which require print-to-PDF, and which remain unconfirmed.

## Future nightly-process design gaps

- **Confirmed boundary:** The process checks portals and downloads new invoices nightly. SAP capture, CC/GL allocation, and AP email are adjacent; the invoice handoff does not gate nightly completion or checkpoint advancement.
- **Checkpoint implementation:** Confirm the checkpoint system of record, first-run lookback, timestamp basis, persistence/write behavior, and recovery or replay handling.
- **Portal configuration and outcomes:** Confirm per-portal login/search inputs, account-not-found behavior, retrieval success criteria, response timeout, and the retry delay; only one retry is confirmed for login/search and retrieval.
- **Invoice/file handling:** Confirm multi-invoice batch semantics, partial retrieval, file integrity validation, duplicate prevention, storage destination, and retention.
- **Operations / Support:** Confirm notification channel and recipients, failure details, expected action, acknowledgment/escalation owner, and follow-up for unresolved portal failures.
- **Database fallback:** Confirm run-log location and availability when the database is unavailable, database recovery policy, and the transaction boundary for recording an invoice and advancing its checkpoint.
- **Reporting:** Confirm daily report contents, recipients, delivery channel, retained evidence, and report-failure handling beyond recording the failure and ending partial.
- **Audit and policy:** Confirm per-run and per-portal evidence fields, privacy classification, access, retention, and credential/logging controls.
- **Adjacent SAP handoff:** Confirm handoff transport and payload, receipt acknowledgment, delivery-failure behavior, and adjacent Action Center task failure handling; the Rental Team Lead's vendor-master update confirmation remains unspecified.
- **Performance:** Confirm expected volume, peak load, overall run duration/SLA, and operational KPI targets; none are currently established.
