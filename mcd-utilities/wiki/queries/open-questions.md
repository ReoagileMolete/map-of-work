---
friendly_name: Open questions
generated:
  by: business-analysis/1.13.81
  at: 2026-12-09T12:18:58Z
sources:
  - resource: /raw/cr057-municipal-statements-signed.pdf
    title: Change Request Document — scope and implementation requirements
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — current evidence and outcomes
---

# Open Questions and Assumptions

## Latest answers and remaining decisions

This reconciliation supersedes the older open-item wording below. Sources: user clarifications in this conversation and [CR057 Cartographer Answers.xlsx](../raw/sources/CR057%20Cartographer%20Answers.xlsx), sheets `Project answers` and `Portals`.

- Five portals are live; the new portals are additions, not a scope discrepancy. Retain cohort UAT before enablement. The bot logs into each portal; detailed access and account configuration belong in the municipality master files, not the process document.
- Run at 22:00 South Africa time each calendar day, including weekends and holidays. There is no fixed finish deadline. Start collecting on go-live night without a backlog sweep. Workbook pilot timing is not an approved deadline.
- Allow 60 seconds for each portal action, then wait 60 seconds and retry once after failure. If it fails again, record an application exception with the reason, notify FIRtech Support Desk and continue where possible. Other processing failures are recorded as business exceptions with a reason. Send the Finance summary to Rita Sewraj and FIRtech Support Desk. Support staff use individual profiles; the audit trail identifies the individual.
- If multiple invoices for the same municipal account appear in the same month, flag every invoice in the group as a **possible duplicate**, even if amounts differ. The flag is not proof of an exact duplicate. Review ownership and what happens to AP delivery and checkpoint advancement while review is pending remain open.
- SQL Server, restricted SharePoint and Microsoft 365 Graph are selected. Physical SQL and fallback-log settings, storage location/access, and mailbox identity/permissions and delivery evidence remain implementation details. AP pickup and SAP allocation stay downstream; the collection bot sends the invoice to AP.
- Detailed portal login steps, credentials, peak load, file-size limits and privacy classification are not PDD questions.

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
