# CR057 — Extend Municipal Statement Downloads to Additional Municipal Portals

## Change Request with Functional and Technical Requirements

**Customer:** McDonald’s South Africa  
**Delivery partner:** FIRtech  
**Document type:** Change Request with Functional and Technical Requirements  
**Revision:** 2.0 — revised after completeness review  
**Prepared:** 20 November 2026  
**Status:** Draft with 19-portal URLs and access descriptions captured; pending remaining profile details and business, technical, and evidence validation  

## 1. Change summary

Extend the municipal statement-download automation beyond the five municipalities covered by the CR057/UAT baseline:

- City of Johannesburg
- City of Cape Town
- City of Tshwane
- Ekurhuleni
- eThekwini Municipality

The extension will add municipality-specific portal profiles and processing paths while preserving the established business outcomes: retrieve an approved current or historical statement, validate and identify the file, record a complete transaction outcome, email successful statements to the bot mailbox, and distribute a reconciled daily report.

This is a **change request**, not a Process Definition Document. The current-process map and source-backed notes are supporting baseline evidence; this document is the change, requirements, acceptance, and approval specification.

## 2. Business reason and expected outcome

Current portal coverage is limited and municipal portals differ in authentication, account-search fields, period selection, navigation, and download behavior. The change is required to reduce manual retrieval, extend coverage in a controlled way, and avoid a monolithic portal-specific workflow.

The expected outcome is a configurable process that:

1. processes only approved and enabled municipality profiles;
2. applies each portal’s approved search and statement-period contract;
3. produces one explicit terminal outcome for every municipality/account/period work item;
4. prevents incorrect-account, wrong-period, duplicate, and unlogged-success conditions;
5. isolates portal failures and makes partial completion visible; and
6. preserves regression behavior for the five existing baseline municipalities.

## 3. Scope and evidence boundary

### 3.1 Current baseline

The signed CR/UAT evidence confirms five baseline municipalities and the following existing outcomes: process launch, database validation, sequential municipality processing, portal login, account search, current- and prior-month retrieval, successful-download logging, statement email to the bot mailbox, daily report generation, and report email distribution.

### 3.2 Configured scope and production boundary

The user-approved inventory contains **19 municipality portals**: five existing portals live in production and 14 additional municipalities to be automated under this CR. The current nightly process covers only Johannesburg, Cape Town, eThekwini (Durban), Tshwane (Pretoria), and Ekurhuleni. The other 14 are the new automation scope, not current-process behavior. Their names, URLs, and high-level statement-access descriptions are recorded in `wiki/as-is/portal-inventory.md` and summarized in Section 5. Each new portal requires an approved profile, implementation, and portal-specific UAT before production enablement.

Each additional portal requires a completed profile, approved account and authentication rules, validated retrieval route, test data, portal-specific UAT evidence, and owner approval before production enablement. Earlier planning notes included Mangaung, but Mangaung is absent from the user's approved 19-portal inventory; it is outside this scope unless added by a separately approved change. The approved scope is 19 portals, not an inferred “17 plus two” count.

### 3.3 In scope

- Municipality and portal profile configuration.
- Municipality-specific authentication, account search, period selection, navigation, and download handling.
- Current-period retrieval and historical-period retrieval where supported and approved.
- Direct PDF download where supported.
- Approved browser print-to-PDF where direct download is unavailable and the route passes UAT.
- File validation, transaction logging, statement email, report generation, reconciliation, retries, exception classification, and controlled reruns.
- Regression testing for the five baseline municipalities.
- Portal onboarding and UAT for each enabled expansion municipality.

### 3.4 Out of scope unless separately approved

- Account creation or maintenance, payment, dispute, tariff, meter, credit, or utility reconciliation processing.
- Bypassing CAPTCHA, MFA, access restrictions, or municipal security controls.
- Direct API integration without an approved stable interface and access agreement.
- Municipalities outside the user-confirmed 19-portal inventory unless added through a separately approved change.
- Changes to third-party municipal portal availability or functionality.

### 3.5 Client master-list prerequisite

The user has supplied URLs and high-level statement-access descriptions for all 19 municipalities; the inventory is recorded in `wiki/as-is/portal-inventory.md`. Before implementation and UAT, the client must provide or approve the remaining profile details for every baseline and expansion municipality. The approved profile pack shall include, where applicable:

- official portal URL and environment;
- municipality and portal owner/contact;
- McDonald’s site and account mapping;
- account number, Business Partner, secondary account field, or other search identifiers;
- authentication method and approved credential/asset reference;
- statement-period inputs and supported historical periods;
- approved download mode;
- test account and negative-test data;
- enablement status and release priority; and
- business and technical approval.

No URL, owner, account mapping, or authentication rule will be treated as confirmed until it is supplied or approved by the client. The Cape Town and Johannesburg search-contract decisions are therefore client inputs, not assumptions to be inferred from public portal descriptions.

## 4. Evidence identity and source discrepancies

The following items must be confirmed before final approval:

- The supplied PDF filename identifies the change as CR057, while its internal Document Information identifies the document as CR000.
- The UAT filename refers to 10 July 2026, while the PDF content states Test Date 15 July 2026 and records sign-off dated 7 August 2026.
- The signed CR extracted content reports an estimated change impact of R179,520.00 and 200 working hours. Confirm whether those figures remain the approved commercial and delivery baseline for this extension.
- The signed CR identifies City of Cape Town as requiring Business Partner, linked Account Number, From Date, and To Date. The UAT text and earlier current-state notes simplify this to Account Number only. The client will provide the approved Cape Town search contract in the master list before implementation and regression sign-off.
- The signed CR includes a review comment indicating that `account_number_two` may be required for Johannesburg. The client will confirm in the master list whether this is mandatory, an alternative account field, or not applicable.

Until the client master list is supplied and approved, these remain client-owned decisions and are not assumptions.

## 5. Municipality inventory

| Municipality | Portal URL | Production status | User-provided statement access |
|---|---|---|---|
| Bitou Local Municipality | https://bitou.cabedocs.com/ | Not confirmed live | Download statement |
| Breede Valley Local Municipality | https://breedevalley.cabedocs.com/ | Not confirmed live | Download statement |
| Buffalo City Metropolitan Municipality | https://buffalocity.cabedocs.com/ | Not confirmed live | Download statement |
| City of Cape Town Metropolitan Municipality | https://eservices.capetown.gov.za/irj/portal | Live | Download statement |
| City of Ekurhuleni Metropolitan Municipality | https://siyakhokha.ekurhuleni.gov.za/ | Live | Download statement |
| City of Johannesburg Metropolitan Municipality | https://www.e-joburg.org.za/ | Live | Download statement |
| City of Matlosana Local Municipality | https://www.matlosana.online/ | Not confirmed live | Download statement |
| City of Tshwane Metropolitan Municipality | https://www.e-tshwane.co.za/ | Live | Download statement |
| eMalahleni Local Municipality (Mpumalanga) | https://mymunicipality-emalahleni.emunsoft.co.za/auth/login | Not confirmed live | Download statement |
| eThekwini Metropolitan Municipality | https://eservices.durban.gov.za/v2/ | Live | Download statement |
| George Local Municipality | https://citizenportal.co.za/ | Not confirmed live | Download statement |
| Matjhabeng Local Municipality | https://matjhabeng.cabedocs.com/ | Not confirmed live | Download statement |
| Mogale City Local Municipality | https://mymunicipality-gt481.emunsoft.co.za/auth/login | Not confirmed live | Download statement |
| Mohokare Local Municipality | https://consumerportal.co.za/ | Not confirmed live | Download statement |
| Nelson Mandela Bay Metropolitan Municipality | https://eservices.nelsonmandelabay.gov.za/NMBM_E-Service/statements/statements | Not confirmed live | Download statement |
| Sol Plaatje Local Municipality | https://www.solplaatje.online/ | Not confirmed live | Download statement |
| uMhlathuze Local Municipality | https://www.e-umhlathuze.co.za/euMhlathuze/ | Not confirmed live | Download statement |
| Polokwane Local Municipality | https://polokwane.cabedocs.com/ | Not confirmed live | View and print / Save as PDF |
| Setsoto Local Municipality | https://mymunicipality-fs191.emunsoft.co.za/ | Not confirmed live | View current and historical statements; direct download unconfirmed |

For every candidate, the exact URL, environment, owner, authentication, account fields, period behavior, download mode, timeout/retry profile, evidence rules, and enablement approval must be recorded before production use.

## 6. Portal profile contract

Each enabled municipality shall have a versioned profile containing, at minimum:

- municipality key and display name;
- province and portal/product name;
- test, UAT, and production URLs;
- business and technical owners;
- authentication method and secure credential-asset reference;
- required account-search fields and validation rules;
- statement-period inputs and supported period types;
- download mode and file-validation rules;
- browser/runtime/network dependencies;
- timeout, retry, backoff, and continuation policy;
- approved file location and retention;
- enabled/disabled status with approval and effective time; and
- portal-specific reason-code mappings and UAT evidence references.

A profile with an unconfirmed download route, missing test data, unresolved credentials, or failed mandatory UAT shall remain disabled.

## 7. Functional requirements

| ID | Requirement | Acceptance evidence | Status / owner |
|---|---|---|---|
| FR-001 | Process only municipality profiles marked `Enabled` for the active environment. Disabled, missing, duplicate, or invalid profiles shall not be processed. | Configuration test shows only approved enabled profiles enter the run; excluded profiles are reported as `Skipped` where required. | Proposed / Technical Owner |
| FR-002 | Use a common transaction contract with an isolated municipality-specific adapter or equivalent configuration boundary. | A change to one municipality profile does not alter the navigation or validation behavior of unrelated portals. | Proposed / Technical Owner |
| FR-003 | Retrieve the current approved statement period for every eligible account. | Current-period test produces the correct statement or an explicit `Not downloaded`/`Failed` outcome. | Baseline intent / Process Owner |
| FR-004 | Retrieve a requested historical period where the municipality supports it and the requested period is valid. | Historical-period test produces the correct period or a controlled unsupported/unavailable result; no substitute period is accepted silently. | Baseline intent / Process Owner |
| FR-005 | Apply the approved municipality-specific search contract. Johannesburg must resolve the `account_number_two` comment; Cape Town must resolve whether Business Partner, linked Account Number, From Date, and To Date are mandatory; other portal contracts must be recorded per profile. | Portal profile, positive search test, and negative/ambiguous search test exist for every enabled municipality. | Open decision / Business + Technical Owners |
| FR-006 | Validate that the selected account belongs to the configured municipality and McDonald’s site using authoritative portal or configuration fields. | Wrong-account, wrong-site, and ambiguous-result tests are rejected and are not marked `Downloaded`. | Proposed / Process Owner |
| FR-007 | Validate that the retrieved statement period matches the requested period. An unverifiable or mismatched period shall not be a successful download. | Correct-period and wrong-period PDF tests produce the expected status and reason code. | Proposed / Technical Owner |
| FR-008 | Use direct PDF download where supported, or an approved browser print-to-PDF route where direct download is unavailable. | The profile records the mode and UAT proves the mode produces a usable statement. | Proposed / Technical Owner |
| FR-009 | Create exactly one terminal result for every work item defined as Municipality + Account + Requested Period + Run ID. | Reconciliation proves 100% of input work items have one terminal result: `Downloaded`, `Not downloaded`, `Skipped`, `Failed`, or `Duplicate prevented`. | Proposed / Process + Technical Owners |
| FR-010 | Log successful and non-successful results with Municipality, Account, requested period, actual period where available, file reference, status, reason code, run ID, attempt number, and timestamp. | Database inspection and report reconciliation confirm required fields and status consistency. | Proposed / Technical Owner |
| FR-011 | Email a successfully validated statement to the approved bot mailbox with the correct attachment and identifying metadata. | Mailbox evidence confirms the correct PDF, municipality, account reference, period, and run correlation. | Baseline intent / Process Owner |
| FR-012 | Generate a daily report showing `Downloaded`, `Not downloaded`, `Skipped`, `Failed`, and `Duplicate prevented` outcomes by municipality and account. | Report totals reconcile to the input population, database results, file results, and email results. | Proposed / Process + Technical Owners |
| FR-013 | Apply the approved retry, continuation, and escalation policy to portal and work-item failures. | Failure-injection tests show the configured retry count, backoff, continuation rule, status, and alert. | Open decision / Technical Owner |
| FR-014 | Enforce duplicate prevention using the approved logical statement identity. An authorised forced rerun must record actor, reason, timestamp, and replacement relationship. | Rerun test creates no unauthorised duplicate record, file, or email. | Proposed / Technical Owner |
| FR-015 | Produce a controlled reason code for login/access failure, account-not-found, ambiguous result, statement-unavailable, period mismatch, download failure, invalid file, duplicate, database failure, mailbox failure, report failure, and portal timeout. | Reason-code catalogue is implemented and each code is exercised by at least one test or documented as not applicable. | Proposed / Technical Owner |
| FR-016 | Preserve the five baseline portal behaviors unless a change is approved and regression-tested. | All five baseline profiles pass the regression suite before any expansion profile is enabled. | Baseline control / Change Owner |
| FR-017 | Do not enable a municipality until its profile, test credentials, test accounts, expected periods, exception cases, security checks, and owner approvals are complete. | Release gate checklist is complete and linked to the portal’s UAT evidence. | Proposed / Change Owner |
| FR-018 | Keep Mangaung disabled for direct automated download until a direct download route or separately approved enquiry-based route is defined and accepted. | Configuration and release review show Mangaung disabled or separately approved. | Open scope decision / Change Owner |

## 8. Technical requirements

| ID | Requirement | Verification | Status / owner |
|---|---|---|---|
| TR-001 | Externalise municipality configuration from common workflow logic. Mandatory fields shall include municipality key, URL, environment, authentication type, account fields, period rules, download mode, enabled status, timeouts, retries, and reason-code mappings. | Configuration schema review and invalid-profile tests. | Proposed / Technical Owner |
| TR-002 | Retrieve passwords, PINs, tokens, and other secrets from UiPath Orchestrator Assets or another approved secure credential store. Secrets shall not appear in source, plain configuration, logs, screenshots, reports, or emails. | Asset review, security review, and masked-log inspection. | Baseline control / Technical + Security Owners |
| TR-003 | Assign a correlation ID to each run and transaction. | Logs, database records, files, emails, and reports can be traced using the run/transaction identifiers. | Proposed / Technical Owner |
| TR-004 | Enforce a logical idempotency key of Municipality Key + Account Key + Period Start + Period End + Statement Type/Version. Define the behavior when a new statement version is published. | Duplicate and authorised-forced-rerun tests. | Open design decision / Technical Owner |
| TR-005 | Define per-portal timeouts, retryable and non-retryable error classes, maximum attempts, backoff, and continuation behavior. | Configuration and failure-injection test. | Open design decision / Technical Owner |
| TR-006 | Isolate portal-specific selectors, navigation, period handling, validation, and error mapping behind the profile/adapter boundary. | Design review and change-impact test. | Proposed / Technical Owner |
| TR-007 | Store files in an approved controlled location with access control, retention, deterministic logical identity, and a physical filename that does not defeat duplicate detection. | File-location, naming, access, and retention review. | Proposed / Technical + Security Owners |
| TR-008 | Validate file existence, non-zero size, readable PDF structure, expected content or metadata where available, and rejection of HTML/error pages or wrong-period files. Where content cannot be validated automatically, use an explicit manual-review outcome. | Positive, invalid-file, wrong-period, and manual-review tests. | Proposed / Technical Owner |
| TR-009 | Store transaction outcomes in the approved database schema. Define whether `StatementSummary` is extended or a separate transaction-results table is used for non-success statuses. | Schema review, write-failure test, and reconciliation. | Open design decision / Technical Owner |
| TR-010 | Reconcile the immutable input-population snapshot to terminal results, files, database records, statement emails, and daily report rows before report distribution. | Reconciliation test with a partial-run scenario. | Proposed / Technical Owner |
| TR-011 | Validate approved mailbox and report recipients, attachment identity, message metadata, attachment size, send result, bounce, and resend behavior. | Positive-send, rejection, bounce, and resend tests. | Proposed / Technical + Process Owners |
| TR-012 | Support controlled continuation after a municipality or work-item failure. The policy shall state whether the failed item is retried, skipped, escalated, or stops the run. | Portal-outage and partial-completion test. | Open design decision / Process + Technical Owners |
| TR-013 | Preserve the current UiPath Assistant/Orchestrator operating model unless a separate deployment change is approved. Record process key, folder, schedule, assets, machine/runtime, and deployment owner. | Deployment, scheduled-run, and configuration review. | Proposed / Technical Owner |
| TR-014 | Protect sensitive data in logs and evidence. Mask account identifiers and secrets according to policy; prohibit full statement content in diagnostic logs. | Security review and log/evidence inspection. | Proposed / Security Owner |
| TR-015 | Record browser, runtime, network, proxy, VPN, certificate, whitelist, and portal compatibility for each profile. | Technical readiness checklist per portal. | Proposed / Technical Owner |
| TR-016 | Monitor and alert on business exceptions separately from technical failures, with threshold, channel, owner, escalation time, and alert deduplication. | Monitoring and alert-delivery test. | Proposed / Operations Owner |
| TR-017 | Separate test, UAT, and production URLs, credentials, accounts, databases, storage, mailboxes, recipients, and configuration versions. | Environment-separation review. | Proposed / Technical + Security Owners |
| TR-018 | Disable or roll back a municipality through versioned configuration without removing unrelated portal profiles. Define effective time and handling of in-flight work. | Disablement and rollback test. | Proposed / Change + Technical Owners |

## 9. Non-functional and control requirements

- **Security:** Apply least privilege to portal, credential, database, mailbox, storage, and Orchestrator access.
- **Confidentiality:** Treat municipal statements, account identifiers, and PIN-related inputs as sensitive business information.
- **Auditability:** Retain run ID, transaction ID, outcome, timestamps, municipality, account reference, period, reason code, and configuration version for the approved retention period.
- **Availability:** A portal outage must produce an explicit outcome and must not create an unreported success or unexplained population gap.
- **Maintainability:** Portal-specific changes shall be isolated, versioned, and documented in the portal profile and onboarding evidence.
- **Recoverability:** Interrupted or failed work shall be restartable under the approved idempotency and state rules.
- **Performance:** Before production enablement, approve numeric targets for maximum completion time, report-distribution deadline, peak input population, retry duration, and allowable failure rate. Test against the approved peak population without relying on an undocumented hard-coded account limit.
- **Access governance:** Record approvals and audit history for credential changes, profile enablement, forced reruns, manual overrides, and production deployment.
- **Evidence governance:** Define retention and access rules for PDFs, logs, screenshots, database records, UAT evidence, and email evidence.

## 10. Exception and recovery requirements

For every exception, the implementation shall define detection point, reason code, retry/backoff, state written, continuation rule, alert recipient, manual action, evidence retained, and rerun behavior.

| Exception family | Required outcome |
|---|---|
| Missing, malformed, duplicate, or disabled profile | Do not process; record configuration failure and identify the owner. |
| Credential-store outage, expiry, or rotation failure | Do not expose secrets; record access failure and route to the credential owner. |
| Invalid credentials, MFA, CAPTCHA, account lockout, or access denial | Do not bypass controls; record the access failure and use an approved manual route. |
| Browser, network, proxy, VPN, certificate, rate-limit, timeout, or session-expiry failure | Apply profile policy; isolate, retry, skip, or escalate with a controlled status. |
| Unexpected portal layout or selector change | Stop unsafe navigation for the affected profile, record the failure, and route to technical support. |
| Account not found, duplicate, or ambiguous match | Do not download; record the account exception and require data/configuration correction. |
| Invalid period, statement unavailable, or wrong period | Do not substitute another period; record requested and actual period where available. |
| Downloaded HTML/error page, zero-byte, corrupt, protected, or wrong-account PDF | Do not email or mark successful; record file-validation failure and retain approved evidence. |
| Storage, disk-space, or file-write failure | Do not report a successful download without a controlled file reference; escalate and reconcile. |
| Database connection, query, insert, or partial-commit failure | Do not report an unlogged success; apply the approved transaction/retry/reconciliation policy. |
| Mailbox, attachment, bounce, or recipient failure | Separate download success from delivery failure; record resend/manual-recovery status. |
| Report generation or reconciliation failure | Do not distribute an unreconciled report; record the report failure and alert the owner. |
| Process termination, machine restart, or schedule overlap | Apply run-lock and resume/rerun policy; prevent duplicate results and deliveries. |
| Partial municipality completion | Report completed, failed, skipped, not-downloaded, and duplicate-prevented outcomes separately. |

## 11. Acceptance criteria and UAT release conditions

The release is acceptable only when:

1. All five baseline portals pass regression testing.
2. Every expansion municipality marked `Enabled` passes its portal-specific mandatory tests.
3. Each enabled portal has a complete profile and approved download mode.
4. Current-period retrieval passes for approved test accounts.
5. Historical-period retrieval passes where supported, and unsupported periods are controlled.
6. Account, municipality, site, and period validation prevents incorrect downloads.
7. Direct-download and approved print-to-PDF paths produce usable statements.
8. Login failure, portal outage, account failure, statement-unavailable, download failure, invalid-file, database failure, mailbox failure, and report failure produce controlled outcomes.
9. Rerun and forced-rerun rules prevent unauthorised duplicate records, files, and emails.
10. The database, files, statement emails, and daily report reconcile to 100% of the input work population.
11. Security review confirms that secrets and prohibited sensitive content are not exposed.
12. Configuration disablement/rollback works without affecting unrelated portals.
13. Business, process, technical, security, and change owners approve the portal onboarding evidence.
14. The release scope is limited to the five existing portals plus the 14 additional municipalities in the user-approved inventory; other municipalities require separate scope approval.

## 12. Portal-by-portal UAT scope

The companion checklist `municipal-statement-downloads-CR057-portal-UAT-checklist.md` is the execution record. It separates baseline regression from expansion onboarding and defines tests UAT-C01 to UAT-C16.

Minimum coverage per enabled portal:

- launch and environment validation;
- secure credential retrieval and login;
- municipality-specific account search;
- correct, incorrect, and ambiguous account/site validation;
- current-period statement;
- historical period where supported;
- file validation and period identity;
- database/result logging;
- bot-mailbox delivery;
- statement-unavailable handling;
- portal/login failure handling;
- rerun and duplicate prevention;
- partial-run handling;
- report reconciliation;
- security/logging review; and
- configuration disablement/rollback.

## 13. Traceability matrix

| Requirement | Source locator | UAT/test coverage | Status |
|---|---|---|---|
| FR-003, FR-011 | UAT PDF TC005 and TC010; signed CR current process | UAT-C05, UAT-C09; baseline regression | Confirmed baseline intent |
| FR-004 | UAT PDF TC006; signed CR period requirement | UAT-C06; portal-specific where supported | Confirmed where supported |
| FR-005 | Signed CR PDF p.5 — Cape Town fields and Johannesburg `account_number_two`; UAT PDF TC007 conflict | UAT-C03, UAT-C04; Cape Town/Johannesburg resolution tests | Open decision |
| FR-009, FR-012 | Signed CR centralized logging/reporting; UAT PDF TC009, TC011, TC012 | UAT-C08, UAT-C14 | Proposed extension |
| FR-014 | Signed CR duplicate-validation and duplicate-storage/email prevention requirement | UAT-C12 | Proposed extension |
| TR-002 | Signed CR technical process outline — Orchestrator Asset credential retrieval | UAT-C02, UAT-C15 | Confirmed control direction |
| TR-004, TR-009 | Signed CR duplicate/logging requirements; UAT PDF TC009 | UAT-C08, UAT-C12, UAT-C14 | Open design decision |
| TR-012 | Signed CR exception-handling requirement; UAT PDF TC003 | UAT-C11, UAT-C13 | Open design decision |
| TR-013 | UAT PDF TC001 and signed CR operating context | UAT-C01 and deployment test | Proposed extension |
| NFR security/evidence | Signed CR centralized logging and monitoring; detailed retention not supplied | UAT-C15 and security review | Requires approval |
| Scope boundary | User-confirmed inventory of 19 portals: five existing plus 14 to automate | Portal inventory and per-portal UAT checklist | Confirmed; no other municipality included |

## 14. Dependencies and decisions required

| Decision ID | Decision | Owner | Required before |
|---|---|---|---|
| DEC-001 | Confirm whether the internal document identifier is CR000 or CR057 and confirm the UAT date discrepancy. | Change Owner | Final approval |
| DEC-002 | Confirm the final municipality count and whether the unsupported “17 then +2” statement should be removed. | Business Owner | Final scope approval |
| DEC-003 | Client to provide the approved Cape Town search contract and confirm Johannesburg `account_number_two` in the portal master list. | Client Process Owner | Baseline regression sign-off |
| DEC-004 | **Open client action:** Reoagile Molete/client to provide the approved portal master list with exact URLs, environments, account populations, portal owners, authentication rules, and secure test-credential references. | Reoagile Molete / Client Technical Owner | Portal UAT and final portal enablement |
| DEC-005 | Approve the logical statement identity, version behavior, and forced-rerun policy. | Technical + Process Owners | Build and UAT |
| DEC-006 | Approve retry, timeout, backoff, continuation, alert, and partial-run rules. | Operations + Technical Owners | Build and UAT |
| DEC-007 | Confirm production database/schema, status model, storage, mailbox, recipients, retention, and report fields. | Technical + Process Owners | Integration UAT |
| DEC-008 | Confirm whether Polokwane print-to-PDF is an approved route. | Business + Technical Owners | Polokwane enablement |
| DEC-009 | Confirm that any municipality outside the approved 19-portal inventory requires a separate scope change. | Change Owner | Any future scope addition |
| DEC-010 | Confirm whether R179,520.00 and 200 working hours remain the approved change-impact baseline. | Change Approver | Commercial/approval sign-off |

## 15. Approval and ownership

| Role | Name | Decision | Date |
|---|---|---|---|
| Business owner | To be confirmed | Pending | — |
| Process owner | To be confirmed | Pending | — |
| Technical owner | To be confirmed | Pending | — |
| Security/data owner | To be confirmed | Pending | — |
| UAT lead | To be confirmed | Pending | — |
| Change approver | To be confirmed | Pending | — |

## 16. Traceability to supporting artifacts

- **Original CR draft:** `drafts/municipal-statement-downloads-CR057-change-request.md`.
- **Current-process baseline:** `wiki/as-is/overview.md`, `wiki/as-is/scope.md`, `wiki/as-is/steps/`, and `wiki/as-is/process.bpmn`.
- **Signed CR evidence:** `wiki/raw/cr057-municipal-statements-signed.pdf`.
- **UAT evidence:** `wiki/raw/cr057-uat-statement-downloads.pdf`.
- **Expansion candidate seeds:** `wiki/to-be/seeds.md`.
- **Open evidence and control gaps:** `wiki/queries/open-questions.md`.
- **Execution checklist:** `drafts/municipal-statement-downloads-CR057-portal-UAT-checklist.md`.
