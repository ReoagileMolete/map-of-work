---
friendly_name: Open questions
generated:
  by: business-analysis/1.13.81
  at: 2026-12-09T10:51:05Z
sources:
  - resource: /raw/cr057-municipal-statements-signed.pdf
    title: Change Request Document — scope and implementation requirements
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — current evidence and outcomes
  - resource: /raw/sources/CR057 Cartographer Answers.xlsx
    title: Project answers — Production schedule, Normal volume, Peak load, Cycle time, SLA and KPIs, Backlog
  - resource: /raw/sources/CR057 Cartographer Answers.xlsx
    title: Project answers — Portal retry, Partial run, Checkpoint location, First-run lookback, Checkpoint date, Checkpoint write and recovery, Database fallback
  - resource: /raw/sources/CR057 Cartographer Answers.xlsx
    title: Project answers — Invoice validation, Multiple invoices and partial downloads, Duplicates and revised invoices
  - resource: /raw/sources/CR057 Cartographer Answers.xlsx
    title: Project answers — SharePoint PDF storage, AP email and downstream pickup, Support notifications, Finance report contents and delivery
  - resource: /raw/sources/CR057 Cartographer Answers.xlsx
    title: Project answers — Audit evidence, Privacy and access, Credential and log rules, Retention and deletion, UAT and approval, SAP handoff, SAP Action Center follow-up
  - resource: /raw/sources/CR057 Cartographer Answers.xlsx
    title: Portals — Municipality, Scope, URLs, account inputs, monthly billing cadence, outcomes and test/approval fields
---

# Open Questions and Assumptions

Workbook answers were supplied in `CR057 Cartographer Answers.xlsx`. Answers labelled **proposed** or explicitly requiring confirmation are not approvals. The workbook's `Portals` inventory lists 25 rows (five live and 20 additional), while the project answer and existing CR scope describe 19 portals (five live plus 14 additions). This is an unresolved scope discrepancy; do not expand the approved 19-portal scope based on the inventory alone.

## Answers captured

- **Schedule:** User states the run should occur every calendar day, including weekends and public holidays. The proposed expanded-run start is 22:00 South Africa time. This matches the current 22:00 schedule; confirm the future schedule as an approved operating target.
- **Volume and duration:** Typical volume is about 200 accounts; peak is “about 50” (unit and timing unspecified); each portal takes about five minutes. These are user-supplied estimates without supporting run history. Confirm volume units, peak timing, and measured end-to-end normal/peak duration. The estimates should be reconciled with sequential processing and the proposed 22:00–02:00 window.
- **SLA/KPIs:** Proposed pilot targets are start at 22:00, finish by 02:00, and send the Finance summary within 15 minutes of completion. Proposed measures are on-time runs, portal outcomes, and retry recoveries. Production targets await peak UAT and approval.
- **Backlog and first run:** The answer says overdue accounts do not matter and collection starts from go-live night. A separate proposed first-run rule says collect the latest completed billing period. These instructions may conflict; confirm whether the go-live run collects only newly available invoices from that night or also the latest completed billing period for portals without checkpoints.
- **Retry/partial runs:** Keep one retry for login, search, or retrieval. Proposed UAT waits are 60 seconds for login/search, 120 seconds for download, and 30 seconds before retry. After a second failure, record portal, step, and reason; alert Support and continue. Mark the run partial for a portal still failing after retry, SQL unable to record a result, or Finance-summary failure; continue where possible. Support reviews outstanding work and reruns affected work after recovery. Confirm proposed timing, alert channel/escalation, and rerun ownership.
- **Checkpoint and recovery:** SQL Server is the per-portal checkpoint source; production database/schema/table/key are still needed from the FIRtech data owner. A proposed date basis is the date printed on the invoice, with timestamps in South Africa time; include same-date candidates in duplicate checks so distinct invoices can be collected. After validating/saving the PDF, record its SharePoint link and advance the checkpoint in one SQL transaction. On SQL failure, retain the prior checkpoint; on rerun, reconcile saved files/register entries before resaving or resending. Confirm the date rule, production schema, transaction implementation, and reconciliation owner.
- **Database fallback:** Proposed to record failures in the approved central UiPath/Orchestrator log, retain prior checkpoints, and have Support reconcile after recovery. Confirm the exact log location, access, and recovery ownership.
- **Invoice handling:** Accept a complete, readable invoice matching municipality, account, and billing period. Send locked, corrupt, incomplete, or mismatched files for review; confirm portal-specific size limits in UAT. Collect each new valid invoice and record successful files individually. Report missing/invalid files and retain the affected checkpoint until recovery or resolution. Confirm this rule in UAT.
- **Duplicates/revisions:** Proposed identity uses municipality, account, billing period, and official invoice number where available, plus a file hash for exact repeats. Link an exact existing copy and skip repeat email; send changed content with the same invoice number for review. Confirm the identity/version policy with the business and data owners.
- **Storage and AP delivery:** Save original PDFs in the approved restricted SharePoint library using a unique approved name. Site, library, folders, and access groups remain open. The collection bot is expected to email each saved PDF to the dedicated AP mailbox through Microsoft 365 Graph and record send status; retry outstanding sends from saved files. McDonald's IT must confirm mailbox, permissions, and send evidence.
- **Support and Finance reporting:** Proposed Support alert after retry failure includes run ID, municipality, masked account identifier, failed step, attempt times, and reason; Support acknowledges and assigns recovery. Channel and escalation deadline remain open. The Finance summary should show run date/status, outcome totals, collected and outstanding items by municipality and billing period, failure reasons, and AP delivery status where applicable, with masked account references if approved. Proposed delivery is through Graph to Rita's approved Finance distribution list; recipients, message reference/error retention, retry owner, and retry timing need confirmation.
- **Audit, privacy, credentials, retention:** Proposed run evidence includes run ID/times, portal, masked account, billing period, attempt/outcome, failure reason, checkpoint change, file link, and delivery reference. Proposed classification is Confidential, subject to FIRtech and McDonald's security approval; limit access to approved Finance, AP, Automation Support, and IT roles as needed and mask account IDs. Store PINs/passwords in authorised UiPath credential assets, use approved staff for OTP, and log asset references/masked IDs. Security owners must approve authorised roles, rotation, revocation, and audit rules. Retention periods and disposal owners remain pending; proposed start events differ by record type and need approval.
- **UAT:** Rita Sewraj and Fundile Mgijima jointly approve UAT. For each addition, test login, retrieval, no invoice, retry, duplicate, checkpoint, and delivery; retain evidence/sign-off under CR057; the answer says enable all 14 additions together after sign-off. Reconcile this count with the workbook's 20 additional portal rows and existing 19-portal scope before baselining the UAT population.
- **AP/SAP and Action Center:** The answer states that once an invoice ID is downloaded, the bot emails it to McDonald's Accounts Payable and the AP bot picks it up. This supports the existing boundary that AP pickup and SAP allocation are downstream and do not gate collection. Proposed Action Center handling routes failed/overdue allocation tasks to Rentals; the Rental Team Lead confirms vendor-master update with completion date/reference. Amanda and Rentals still need to agree the escalation route.

## Remaining open items

1. Resolve the portal count/scope discrepancy: 19 total (five live + 14 additions) versus 25 workbook inventory rows (five live + 20 additional). Confirm which 14 additions are in CR057; do not infer them.
2. Reconcile “start downloading from go-live night” with the proposed first-run latest-completed-period lookback, including per-portal behavior when no checkpoint exists.
3. Validate the volume estimates (“about 200” typical; “about 50” peak), their units/time period, peak timing, and measured per-portal/full-run duration against the proposed run window.
4. Approve future schedule, pilot/production SLA and KPI targets after peak UAT.
5. Obtain approved SQL production database/schema/table/key; confirm invoice-date/checkpoint rules, SQL transaction/reconciliation design, fallback log location/access, and recovery ownership.
6. Complete each in-scope portal profile: owner, McDonald's site/account mapping, authentication/search inputs, credential asset reference, environment/test account, billing-period behavior, supported download mode, validation limits, no-invoice/account-not-found signals, and UAT approval. The workbook gives URLs and high-level access notes but does not complete these profiles.
7. Approve duplicate/version identity, partial-download checkpoint semantics, retry timing, rerun behavior, and manual-review path.
8. Confirm SharePoint site/library/folders/access groups; AP mailbox/Graph permissions and send evidence; Finance recipients, report delivery evidence, and retry ownership; Support alert channel and escalation deadline.
9. Obtain security approval for classification/access, credential/OTP roles and rotation/revocation/audit controls; approve retention periods and disposal owners for PDFs, mail, SQL history, logs, reports, and UAT evidence.
10. Confirm UAT evidence location and approval process for the agreed in-scope additions; resolve Action Center escalation ownership with Amanda and Rentals.

## Scope boundary and source-backed assumptions

- The current baseline remains five production-live portals; the additional portals are not current-process behavior. The CR's 19-portal boundary remains controlling until the scope discrepancy is explicitly resolved.
- Preserve sequential processing unless a separately approved decision changes it.
- The nightly collection outcome ends after a correct invoice is stored, checkpoint/result is recorded, and AP email status is tracked as designed. AP pickup, SAP allocation, and Action Center follow-up remain downstream activities, not prerequisites for collection completion.
- Values described above as proposed, estimated, or pending owner/security approval remain assumptions for review, not confirmed production requirements.
