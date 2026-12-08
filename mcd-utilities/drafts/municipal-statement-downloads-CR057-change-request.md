# Change Request and Requirements Specification

## CR057 — Extend Municipal Statement Downloads to Additional Municipal Portals

**Customer:** McDonald’s South Africa  
**Delivery partner:** FIRtech  
**Document type:** Change Request with Functional and Technical Requirements  
**Current baseline:** CR057 signed change request and UAT evidence  
**Prepared:** 20 November 2026  
**Status:** Draft for requirements validation  

## 1. Change summary

Extend the existing municipal statement-download automation beyond the five portals covered by the signed CR057/UAT baseline:

- City of Johannesburg
- City of Cape Town
- City of Tshwane
- Ekurhuleni
- eThekwini

The requested extension adds municipality-specific portal handling while preserving the current business outcomes: retrieve current-month or requested prior-month statements, record the result, email downloaded PDFs to the bot mailbox, and distribute the daily Excel report.

This is a **change request**, not a Process Definition Document. The current-process map and supporting notes are baseline evidence for this change request; this document is the implementation and approval specification for the portal expansion.

## 2. Business reason and expected outcome

The current automation has limited municipal portal coverage. Additional municipalities use different portal products, authentication rules, navigation paths, statement-period controls, and download mechanisms. Without a controlled extension, statement retrieval remains partly manual and the operating team must maintain separate portal workarounds.

The change should provide one controlled process that can process the approved municipality/account configuration, isolate municipality-specific behavior, record a consistent outcome for every account and statement period, and make portal failures visible without losing the status of other work items.

## 3. Scope

### 3.1 In scope

- Add approved municipality and portal configurations.
- Add portal-specific authentication and account-search handling.
- Support current-month statement retrieval and approved prior-month retrieval where the portal provides it.
- Support direct PDF download where available.
- Support a print-to-PDF route only where it is explicitly approved, technically reliable, and accepted in UAT.
- Validate the downloaded file sufficiently to confirm that it is usable and associated with the intended municipality, account, and statement period.
- Preserve the existing database logging, bot-mailbox delivery, daily report, and UAT evidence expectations.
- Record municipality-level success, not-downloaded, skipped, and failed outcomes.
- Provide a repeatable onboarding and UAT checklist for each additional portal.

### 3.2 Out of scope unless separately approved

- Municipal account creation or maintenance.
- Payment, dispute, tariff, meter, credit, or reconciliation processing.
- Changes to municipal portal availability or third-party portal functionality.
- Bypassing CAPTCHA, MFA, access controls, or other municipal security controls.
- Direct API integration where the municipality has not supplied or approved a stable interface.
- Automatic retrieval through email enquiry for Mangaung without a separately approved operating and security design.

## 4. Municipality expansion inventory

The supplied list contains the five current CR057/UAT municipalities plus fourteen expansion candidates. The original note refers to seventeen municipalities, then adds Polokwane and Mangaung; the final inventory below therefore requires scope-owner validation before build approval.

| Province | Municipality | Portal or route described in supplied information | Initial classification |
|---|---|---|---|
| Eastern Cape | Buffalo City | Buffalo City portal; expand account and select Download PDF | Direct-download candidate |
| Eastern Cape | Nelson Mandela Bay | Statements page; account number and PIN; Compumade-powered | Direct-download candidate |
| Gauteng | Mogale City | Online Statements | Direct-download candidate |
| KwaZulu-Natal | uMhlathuze | e-uMhlathuze; current and historical statements | Direct-download candidate |
| Free State | Matjhabeng | Statements portal | Direct-download candidate |
| Free State | Mohokare | Consumer Portal | Direct-download candidate |
| Mpumalanga | eMalahleni | Municipal website; Download statement | Direct-download candidate |
| North West | City of Matlosana | Matlosana Online; latest statement | Direct-download candidate |
| Northern Cape | Sol Plaatje | Online Accounts | Direct-download candidate |
| Western Cape | George | Citizen Portal | Direct-download candidate |
| Western Cape | Bitou | Statement Portal | Direct-download candidate |
| Western Cape | Breede Valley | Online Accounts | Direct-download candidate |
| Limpopo | Polokwane | Online access; Print → Save as PDF described | Print-to-PDF candidate |
| Free State | Mangaung | Online viewing/payment described; monthly statement enquiry route | Direct portal download unconfirmed |

The exact portal URLs, production status, account list, authentication method, statement-period behavior, and approved download route must be completed in the portal configuration before each municipality is enabled.

## 5. Functional requirements

| ID | Requirement | Rationale | Acceptance evidence |
|---|---|---|---|
| FR-001 | The process shall load only municipalities marked `Enabled` in the approved configuration. | Prevents unapproved portals from entering production. | Configuration review and execution log. |
| FR-002 | Each municipality shall have an isolated portal adapter or equivalent configuration-driven navigation path. | Prevents one portal change from silently breaking all portals. | Design review and portal-specific test execution. |
| FR-003 | The process shall retrieve the current-month statement for each eligible account. | Preserves the current CR057 business outcome. | PDF and database record for each successful test account. |
| FR-004 | The process shall retrieve a requested prior-month statement when the municipality portal supports that period and the request is valid. | Preserves the existing backdated retrieval capability. | UAT test using an approved prior-month account/period. |
| FR-005 | The process shall apply the configured account-search rule for each municipality, including Account Number only or Account Number plus PIN where required. | Municipal portals do not share one search rule. | Positive account-search tests per portal. |
| FR-006 | The process shall verify that the selected account belongs to the configured municipality and McDonald’s site before downloading. | Prevents cross-account or cross-site retrieval. | Negative account-match test and audit record. |
| FR-007 | The process shall verify that the statement period selected matches the requested period. | Prevents wrong-period statements entering downstream processing. | Current- and prior-month validation evidence. |
| FR-008 | The process shall download a PDF directly where supported, or use an approved print-to-PDF route where direct download is unavailable. | Supports portal variation without changing the business outcome. | Portal-specific UAT evidence and usable PDF. |
| FR-009 | The process shall record a result for every account/municipality/statement-period work item. | Ensures no silent omissions. | Reconciliation of input population to result records. |
| FR-010 | A successful download shall be logged with Municipality, Account Number, statement period, file reference, download count, status, run identifier, and created date/time. | Extends the current `StatementSummary` logging requirement with traceability needed for multiple portals. | Database record inspection. |
| FR-011 | A successful statement shall be emailed to the configured bot mailbox with the correct PDF attachment and identifying metadata. | Preserves downstream delivery. | Mailbox evidence and attachment validation. |
| FR-012 | The daily Excel report shall show downloaded, not downloaded, skipped, and failed outcomes by municipality and account. | Makes partial completion visible. | Report comparison with database and execution results. |
| FR-013 | Portal failures shall be isolated to the affected work item or municipality according to the approved retry/continue rule. | One unavailable portal should not silently erase the status of other portals. | Failure-injection UAT and partial-run report. |
| FR-014 | The process shall support safe reruns without creating duplicate successful records or duplicate downstream delivery unless explicitly authorised. | Prevents duplicate statements and duplicate emails. | Rerun/idempotency test. |
| FR-015 | The process shall produce a clear exception reason for login failure, account-not-found, statement-unavailable, download failure, invalid file, database failure, mailbox failure, report failure, and portal timeout. | Enables support and manual recovery. | Exception-code catalogue and negative tests. |
| FR-016 | The process shall retain the existing five-portal behavior unless a change is approved and regression-tested. | Protects the signed/UAT baseline. | Regression test results for all five current portals. |
| FR-017 | A municipality shall not be enabled until its portal profile, test credentials, test accounts, expected periods, exception cases, and business owner approval are complete. | Creates a controlled onboarding gate. | Completed portal onboarding checklist. |
| FR-018 | Mangaung shall remain disabled for direct automated download until the direct portal route or an approved enquiry-based alternative is confirmed. | The supplied information does not confirm a direct download. | Configuration status and scope decision. |

## 6. Technical requirements

| ID | Requirement | Implementation direction | Verification |
|---|---|---|---|
| TR-001 | Portal configuration shall be externalised from workflow logic. | Store municipality key, portal URL, authentication type, account-field rules, period rules, download mode, selectors/locators, timeout, retry policy, and enabled status in approved configuration. | Configuration inspection and deployment test. |
| TR-002 | Credentials shall be retrieved from approved secure credential storage. | Do not store passwords or PINs in source code, plain configuration, logs, report output, or email content. | Security review and log inspection. |
| TR-003 | Each transaction shall carry a correlation/run identifier. | Include run ID, municipality, account, period, and status in structured logs and database records. | Log and database traceability test. |
| TR-004 | The idempotency key shall be defined and enforced. | Recommended key: Municipality + Account Number + Statement Period + approved statement version rule. | Duplicate/rerun test. |
| TR-005 | The workflow shall use explicit timeout and retry settings per portal interaction. | Configure page load, authentication, search, statement retrieval, download, database, and email timeouts separately where required. | Failure-injection test and configuration review. |
| TR-006 | Portal-specific logic shall be isolated so that selectors, navigation, and period handling can be changed without rewriting the common orchestration. | Use a common transaction contract with municipality adapters or equivalent components. | Code/design review and change-impact test. |
| TR-007 | Downloaded files shall be written to an approved controlled location. | Use deterministic naming containing municipality, account, period, and run or transaction reference; define retention and access. | File-path, naming, access, and retention test. |
| TR-008 | The workflow shall validate the downloaded file before downstream delivery. | At minimum validate file existence, non-zero size, readable PDF structure, expected account/municipality/period evidence where available, and no unexpected HTML/error page. | Positive and negative file-validation tests. |
| TR-009 | Database writes shall be transactional and observable. | Record successful, not-downloaded, skipped, and failed statuses according to the approved schema; define behavior when the database is unavailable. | Schema review, write-failure test, and reconciliation. |
| TR-010 | Database/report totals shall reconcile to the input work population. | Report generation shall identify missing result records and partial municipality completion before distribution. | Reconciliation test. |
| TR-011 | Email delivery shall validate recipients and attachment identity. | Configure bot mailbox and report recipients as managed settings; record send result and failure reason. | Mailbox and negative-send tests. |
| TR-012 | The process shall support controlled continuation after a municipality-level failure. | Define whether the failed municipality is skipped, retried, or stops the run; remaining municipalities must have explicit statuses. | Portal-outage simulation. |
| TR-013 | The process shall be deployable and schedulable through the existing UiPath operating model. | Preserve current Assistant/Orchestrator launch approach unless a separate deployment change is approved. | Deployment and scheduled-run test. |
| TR-014 | Logging shall protect sensitive data. | Mask credentials/PINs and avoid writing full sensitive statement contents to logs; restrict screenshots and attachments to approved evidence. | Security/log review. |
| TR-015 | Browser, runtime, network, proxy, and portal compatibility shall be documented per portal. | Record supported browser/runtime versions and any VPN, proxy, certificate, or whitelist dependency. | Technical readiness checklist. |
| TR-016 | Monitoring shall distinguish business exceptions from technical failures. | Use standard reason codes and alerting for authentication, portal availability, account, statement, file, database, email, and report failures. | Monitoring and alert test. |
| TR-017 | Test and production configurations shall be separated. | Test credentials, URLs, accounts, storage, database, mailbox, and recipients must not be mixed with production values. | Environment configuration review. |
| TR-018 | The solution shall support rollback by configuration. | A municipality can be disabled without removing the common workflow or changing unrelated portal profiles. | Disable/rollback test. |

## 7. Non-functional requirements

- **Security:** Use least-privilege access for portals, credentials, database, mailbox, storage, and Orchestrator resources.
- **Auditability:** Retain run ID, transaction outcome, timestamps, municipality, account reference, period, and exception reason for the approved retention period.
- **Availability:** A single portal outage should not cause an unreported success for other portals or an unexplained total gap.
- **Maintainability:** Portal-specific changes should be isolated and documented through the portal profile and onboarding checklist.
- **Recoverability:** A failed or interrupted run must be restartable using the defined idempotency and status rules.
- **Performance:** The delivery team shall baseline execution time and success rate per municipality before setting production targets.
- **Data protection:** Municipal statements and account identifiers shall be treated as sensitive business information and stored/distributed only through approved locations and recipients.

## 8. Exception and recovery requirements

The implementation shall define, for each exception, detection point, reason code, retry count, wait/backoff, continuation rule, status written, alert recipient, manual recovery action, and rerun behavior.

| Exception family | Required outcome |
|---|---|
| Invalid, expired, blocked, MFA, or CAPTCHA access | Do not bypass controls; record the access failure, follow the approved manual route, and mark the affected work clearly. |
| Portal unavailable, timeout, or changed layout | Apply configured retry; if unresolved, isolate the municipality and continue or stop according to the approved rule. |
| Account not found or ambiguous account | Do not download; record the account exception and require data/configuration correction. |
| Statement unavailable or wrong period | Record not downloaded with the requested period and portal response; do not substitute another period without approval. |
| Downloaded file invalid or wrong account/period | Prevent email and database success status; retain the failure evidence according to policy. |
| Database unavailable or write failure | Do not report an unlogged success; define queue/retry/reconciliation behavior before production. |
| Mailbox or report-email failure | Record delivery failure separately from download success and define resend/manual recovery. |
| Partial municipality completion | Report completed, failed, skipped, and not-downloaded counts separately. |

## 9. Acceptance criteria and UAT

The expanded release is acceptable only when:

1. The five existing CR057/UAT portals pass regression tests.
2. Each newly enabled municipality passes a portal-specific happy-path test.
3. Current-month retrieval passes for approved test accounts.
4. Prior-month retrieval passes where the portal supports it.
5. Account and municipality matching prevents an incorrect account from being downloaded.
6. Direct-download and approved print-to-PDF paths produce usable PDFs.
7. Invalid credentials, unavailable statements, portal outage, download failure, database failure, email failure, and report failure are handled with explicit outcomes.
8. A rerun does not create unapproved duplicate database records or duplicate statement delivery.
9. Database records, downloaded files, bot-mailbox messages, and daily report totals reconcile.
10. The daily report identifies each municipality and account outcome.
11. Security review confirms that credentials/PINs are not exposed in logs, files, reports, or emails.
12. Business and technical owners approve the municipality onboarding checklist and production enablement.

## 10. Dependencies and decisions required

- Confirm the final municipality inventory and resolve the count discrepancy in the supplied list.
- Supply exact portal URLs and environment details.
- Supply approved test and production account populations.
- Confirm credential owners, credential rotation, MFA/CAPTCHA policy, and access approvals.
- Confirm the production database, `StatementSummary` schema, report columns, storage location, mailbox, recipients, and retention.
- Confirm retry, timeout, continuation, partial-run, and rerun rules.
- Confirm whether print-to-PDF is acceptable for Polokwane.
- Confirm the approved Mangaung route; keep it excluded from direct automated download until confirmed.
- Confirm target delivery date, release process, and UAT sign-off owners.

## 11. Traceability

- **Current baseline:** `wiki/as-is/overview.md`, `wiki/as-is/scope.md`, `wiki/as-is/steps/`, and `wiki/as-is/process.bpmn`.
- **Signed change request evidence:** `wiki/raw/cr057-municipal-statements-signed.pdf`.
- **UAT evidence:** `wiki/raw/cr057-uat-statement-downloads.pdf`.
- **Expansion candidates:** `wiki/to-be/seeds.md` and the municipality inventory in this document.
- **Open controls and unresolved facts:** `wiki/queries/open-questions.md`.

## 12. Approval

| Role | Name | Decision | Date |
|---|---|---|---|
| Business owner | To be confirmed | Pending | — |
| Process owner | To be confirmed | Pending | — |
| Technical owner | To be confirmed | Pending | — |
| Change approver | To be confirmed | Pending | — |
