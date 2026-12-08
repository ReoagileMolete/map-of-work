---
schemaId: answer-flow
statusPresets:
  - label: from docs
    color: accent
  - label: needs confirmation
    color: warning
  - label: missing
    color: neutral
stages:
  - id: facts_as_is
    title: FACTS (AS-IS)
  - id: analysis_to_be
    title: ANALYSIS (TO-BE)
---

# Project TaskList

- [x] Identity & domain [id:: chk_identity_domain_5de015] [stage:: facts_as_is] [status:: confirmed]
- [x] Source inventory [id:: chk_source_inventory_ef1e5c] [stage:: facts_as_is] [status:: confirmed]
- [x] Process frame [id:: chk_process_frame_2ac698] [stage:: facts_as_is] [status:: confirmed]
- [x] Systems & data observed [id:: chk_systems_data_59b2e0] [stage:: facts_as_is] [status:: confirmed]
- [x] Compliance & policy terms [id:: chk_compliance_policy_559e9c] [stage:: facts_as_is] [status:: confirmed]
- [x] Metrics & mining signals [id:: chk_metrics_mining_4a68c7] [stage:: facts_as_is] [status:: confirmed]
- [x] Pain points & aspirations [id:: chk_pain_points_418631] [stage:: facts_as_is] [status:: confirmed]
- [x] Stage model [id:: chk_stage_model_7445bc] [stage:: analysis_to_be] [status:: confirmed]
- [x] Stage tasks [id:: chk_stage_tasks_b74068] [stage:: analysis_to_be] [status:: confirmed]
- [x] Personas [id:: chk_personas_fa2ea3] [stage:: analysis_to_be] [status:: confirmed]
- [x] Integrations to build [id:: chk_integrations_90a6e3] [stage:: analysis_to_be] [status:: confirmed]
- [x] Data entities [id:: chk_data_entities_39689d] [stage:: analysis_to_be] [status:: confirmed]
- [x] Compliance controls [id:: chk_compliance_controls_9a9baf] [stage:: analysis_to_be] [status:: confirmed]
- [x] KPIs [id:: chk_kpis_5bfb14] [stage:: analysis_to_be] [status:: confirmed]
- [x] Improvements [id:: chk_improvements_c3eb9e] [stage:: analysis_to_be] [status:: confirmed]
- [x] Design decisions, conflicts & assumptions [id:: chk_design_decisions_992fea] [stage:: analysis_to_be] [status:: confirmed]

```task-record chk_stage_model_7445bc
description: |
  Define the future nightly process lifecycle and its scope boundary.
answer: |
  Three lanes use Studio/Orchestrator; AP email is in-scope and tracked separately; bot pickup and SAP are downstream; Finance gets its own summary.
provenance: |
  wiki/to-be/overview.md; wiki/to-be/participants-and-lanes.md; wiki/to-be/transformation-decisions.md; wiki/to-be/data-objects.md
updatedBy: Cartographer
updatedAt: 2026-12-01T16:06:52.594+02:00
```

```task-record chk_stage_tasks_b74068
description: |
  Define activities, ownership, routes, handoffs, and exception handling in the nightly process.
answer: |
  Exception routes include portal retry, AP delivery retry, register/report failures, and separate non-gating SAP handoff; mailbox pickup is downstream.
provenance: |
  wiki/to-be/overview.md; wiki/to-be/bpmn-details.md; wiki/to-be/participants-and-lanes.md; wiki/to-be/activities.md; wiki/to-be/events-and-triggers.md; wiki/to-be/message-and-timer-flows.md; wiki/to-be/gateways-and-routes.md; wiki/to-be/business-rules.md; wiki/to-be/exception-handling.md; wiki/to-be/data-objects.md; wiki/to-be/benefits.md; wiki/to-be/transformation-decisions.md; wiki/to-be/transaction-state-model.md; wiki/to-be/allocation-handoff.md; wiki/entities/people/raci.md; wiki/queries/open-questions.md
updatedBy: Cartographer
updatedAt: 2026-12-01T16:04:02.275+02:00
```

```task-record chk_personas_fa2ea3
description: |
  Identify future-state owners for client, portal, technical, security, UAT, operations, and exception work.
answer: |
  Rita/Fundile: process/UAT; Rita: portal/Finance; Support Desk: ops; McDonald’s IT: AP; FIRtech: data; joint security; Amanda: SAP; Rentals validates; broader UAT scope unclear.
userNote: |
  Rentals team they will validate any tasks that need to be validated 
  FIRtech support desk will assist with any queries
  what other roles are there in this process?
provenance: |
  wiki/to-be/personas.md; wiki/to-be/allocation-handoff.md; wiki/entities/people/raci.md
updatedBy: Cartographer
updatedAt: 2026-11-23T22:43:23.482+02:00
```

```task-record chk_integrations_90a6e3
description: |
  Define the future integration boundary for orchestration, portals, credentials, persistence, storage, email, and alerts.
answer: |
  SQL Server/SharePoint are selected; Graph emails saved invoices to AP in-scope and sends Finance a summary; mailbox pickup/SAP are downstream; named owners are assigned.
userNote: |
  Retain the three agreed lanes. Track each statement by municipality, account number and billing period.
  - Orchestration – Build the portal download workflow in UiPath Studio and start it manually for the first test. Use Orchestrator for scheduled runs. Confirm whether any hand-off between lanes needs Maestro.
  - Portals and credentials – Use the municipality’s URL from the portal register. Retrieve the login from a UiPath credential asset. Where a portal requires an OTP, pause for the authorised user to enter it. Confirm the login and download steps for each municipality.
  - Tracking and storage – Keep a register showing the collection status, last attempt, reason for any failure and link to the saved PDF. Check the register before downloading again. We propose a SharePoint list for tracking and a restricted SharePoint document library for the original PDFs, subject to confirmation.
  - Email, alerts and reporting – Where statements arrive by email, use the agreed Finance mailbox and record them in the same register. Send Finance a summary of statements collected and outstanding after each run. Route technical failures to Automation Support. Confirm the mailbox address and recipients.
  - SAP handoff – Mark collection complete once the correct PDF is saved and linked to its register entry. Track the SAP handoff separately so a delay or failure in SAP does not hold up statement collection. Confirm who receives the handoff, which fields they need and how it will be sent.
provenance: |
  wiki/to-be/overview.md; wiki/to-be/participants-and-lanes.md; wiki/to-be/data-objects.md; wiki/to-be/message-and-timer-flows.md; wiki/to-be/transformation-decisions.md; wiki/to-be/transaction-state-model.md; wiki/entities/applications/bot-mailbox-and-report-email.md; wiki/queries/open-questions.md
updatedBy: Cartographer
updatedAt: 2026-12-01T16:19:50.632+02:00
```

```task-record chk_data_entities_39689d
description: |
  Define future run, transaction, statement, file, delivery, result, and configuration entities.
answer: |
  Seven linked records track each run, request, invoice, PDF, delivery, attempt, and municipality; SQL Server and restricted SharePoint are selected, while SAP remains separate.
userNote: |
  Choose **Answer** and paste the text below. It gives Cartographer a proposed set of records so you can trace an account from the Excel input to the downloaded PDF and its delivery to the mailbox.

  > Use the following seven records for the future process. Keep processing and delivery statuses in the database and link them to the saved PDFs.
  >
  > | Record | What to capture |
  > |---|---|
  > | **Run** | One Run ID each time the automation starts. Record the source Excel file, target billing period, start and end times, and overall status. |
  > | **Transaction** | One collection request per **municipality + account number + billing period**. Give it a Transaction ID and track its current status. Read the Excel account number as text to preserve leading zeros. Reuse the same transaction if the request is retried. |
  > | **Statement or invoice** | Give each document its own Document ID. Link it to the transaction and capture the document type, municipal document number where available, issue date and billing period. One account can have several invoices in the same month. |
  > | **File** | For each saved PDF, record its Document ID, filename, storage link, download time and file fingerprint so an identical download can be recognised. |
  > | **Delivery** | Track the file sent, destination mailbox, delivery status, time sent and email reference where available. If sending fails, retry from the saved file. |
  > | **Result** | For each attempt, link the Run ID and Transaction ID. Record the outcome as **saved, duplicate, possible revision, unavailable or failed**. For a duplicate, link to the existing file. For a failure, record the reason. |
  > | **Configuration** | Maintain each municipality’s portal URL, UiPath credential reference, storage location and destination mailbox. |
  >
  > **Duplicate handling:** Use the municipality, account, document type and official document number where available. An identical PDF already saved for that account and period can reuse the existing file. If the same document number returns a different PDF, flag it as a possible revision. Retry any outstanding mailbox delivery and skip deliveries already recorded as sent.
  >
  > Track the **SAP allocation handoff** separately so its status does not delay statement collection. Finalise the document-matching fields after checking sample invoices from each portal.
provenance: |
  wiki/to-be/data-objects.md; wiki/to-be/transaction-state-model.md; wiki/to-be/transformation-decisions.md; wiki/to-be/allocation-handoff.md
updatedBy: Cartographer
updatedAt: 2026-11-23T22:31:38.430+02:00
```

```task-record chk_compliance_controls_9a9baf
description: |
  Define future security, privacy, audit, access, retention, and evidence controls.
answer: |
  Proposed controls cover least privilege, secret masking, versioned approvals, audit history, retention, redaction, and controlled evidence storage.
userNote: |
  Choose **Answer** and paste this as the proposed control design.

  > Apply the following controls across all three municipal statement collection lanes.
  >
  > - **Access and portal onboarding** – Record who authorised access to each municipality and account. Give the robot only the permissions needed to retrieve statements. Finance can access original PDFs for its assigned accounts. Support can access redacted logs and test evidence. Review access when responsibilities change.
  > - **Credentials and privacy** – Store portal credentials in an approved credential vault and keep only the credential reference in configuration. Exclude passwords and OTPs from Excel, logs, emails and screenshots. Mask account numbers in support alerts. [About Assets](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/about-assets?utm_source=chatgpt.com)
  > - **Approvals and changes** – Keep a version history of each portal setup, workflow and account-to-mailbox mapping. Before a change goes live, record what changed, who approved it and its effective date.
  > - **Audit and reconciliation** – Link each Excel account and billing period to its Run ID, Transaction ID, collection outcome, stored file reference and email delivery reference. Record timestamps and who or what performed each action. Preserve the history of retries, duplicates and manual overrides. Reconcile every input account to an outcome after each run.
  > - **Evidence and delivery** – Verify the account, billing period and approved recipient before sending a statement. Store the original PDF unchanged in the restricted document library. Use redacted copies for testing and support.
  > - **Retention and disposal** – Confirm retention periods separately for original statements, audit logs and test evidence. Apply the client’s approved schedule and any applicable legal hold, then securely dispose of records when retention is no longer authorised. [justice.gov.za](https://www.justice.gov.za/legislation/acts/2013-004.pdf?utm_source=chatgpt.com)
  >
  > **Items for client confirmation** are the named approvers, authorised users and mailboxes, evidence storage location, and retention period for each record type.
provenance: |
  wiki/to-be/compliance-controls.md; wiki/to-be/portal-onboarding.md; wiki/to-be/controls-and-reconciliation.md
updatedBy: Reoagile Molete
updatedAt: 2026-11-23T15:59:06.780+02:00
```

```task-record chk_kpis_5bfb14
description: |
  Define future operational KPIs, thresholds, segmentation, and monitoring signals.
answer: |
  Proposed KPIs cover success, duration, retries, portal errors, file validation, duplicates, delivery, report timeliness, backlog, and reconciliation.
userNote: |
  Choose **Answer** and paste the wording below. The percentages and time limits are proposed pilot targets for Finance and Support to review after the first full billing cycle.

  > Monitor all three lanes by **municipality, processing lane and billing period**. Show counts alongside percentages, such as **19 of 20 accounts collected (95%)**. Count each municipality, account and billing period once, even when the robot retries.
  >
  > | KPI | Proposed target and monitoring signal |
  > |---|---|
  > | **Collection success** | By the agreed cut-off, **at least 95%** of accounts due have all expected PDFs validated and saved. An existing validated PDF counts once. Show statements the municipality has not yet issued as a separate outstanding reason. |
  > | **Processing time** | Track total run time and time per account. Alert Support if a scheduled run fails to start or misses its agreed finish time. Set duration targets per municipality after the pilot. |
  > | **Retries and portal errors** | Report the percentage of attempted accounts needing a retry. Alert Support if **more than 10%** need a retry, one portal returns **three consecutive technical errors**, or a portal login is locked. |
  > | **File validation and duplicates** | Every released PDF must open and match the municipality, account and billing period. Hold mismatches for review. Count duplicates detected and target **zero incorrect files or unintended repeat deliveries**. |
  > | **Mailbox delivery** | Target **at least 99%** of required deliveries accepted by the mail service by cut-off. Keep the message reference and flag failed sends or subsequent bounces. |
  > | **Report timeliness** | Issue the summary within **30 minutes of each run ending**. Flag any missing or late report. |
  > | **Backlog and ageing** | At cut-off, show Finance each overdue account, how long it has been outstanding, why, who owns it and the next action. Target **zero overdue items without an owner**. |
  > | **Reconciliation** | Account for **100% of Excel input rows** after every run, including duplicate or invalid inputs. Every collection request must have a current database status. Flag any unexplained difference immediately. |
  >
  > Finance will confirm the collection and delivery cut-offs for each municipality in **SAST**. Track the downstream SAP allocation handoff separately so a delay in SAP does not reduce the statement collection success rate.
provenance: |
  wiki/to-be/kpis-and-monitoring.md; wiki/to-be/controls-and-reconciliation.md
updatedBy: Reoagile Molete
updatedAt: 2026-11-23T16:01:27.893+02:00
```

```task-record chk_improvements_c3eb9e
description: |
  Capture future improvements that address limited coverage, portal variation, manual effort, and weak exception visibility.
answer: |
  Expand to 19 portals after UAT; unmatched SAP CC/GL creates a Rentals Action Center task, then Rita gets vendor number, selected CC, and account number to update the vendor master.
userNote: |
  in current process, to determine the current cost centre (cc) and general ledger (gl) account allocation it looks up the information in the sap vendor master.  If it cannot match, it throws out a business exception 

  in the future this will be updated.  If it cant find a match in the vendor master it will create and action centre task when the users must select the cc and GL

  once they submit that task, an email will be send the Rental Team Lead for them to update the vendor master.  The email will say something along the line of the cc/gl allocation was submitted manually, please update the vendor master accordingly .  the email will provide the vendor number, cost centre and municipal account nubmer
provenance: |
  wiki/to-be/benefits.md; wiki/to-be/overview.md; wiki/to-be/transformation-decisions.md; wiki/to-be/allocation-handoff.md; wiki/to-be/personas.md
updatedBy: Cartographer
updatedAt: 2026-12-01T10:49:49.109+02:00
```

```task-record chk_design_decisions_992fea
description: |
  Track route, client inputs, state, retry, idempotency, storage, reporting, and enablement decisions.
answer: |
  SQL Server/SharePoint selected; Graph emails AP invoices in-scope and Finance a summary; mailbox pickup/SAP are downstream; named owners are assigned.
userNote: |
  Choose **Answer** and paste this. It records the agreed retry and duplicate rules while leaving the technical decisions open.

  > **Confirmed decisions**
  >
  > - Follow the three agreed processing lanes. If a municipal portal is unavailable, **retry once**. If the second attempt also fails, record both attempts, leave the account outstanding for follow-up and continue with the next account.
  > - When an invoice is confirmed as a **duplicate**, record the result and link it to the original file. Skip repeat storage and email forwarding, save the checkpoint and continue. If the original email failed, track that as a separate delivery issue against the saved file.
  > - Track the SAP allocation handoff separately. A delay in SAP leaves the statement collection result intact.
  >
  > **Proposed rules and client inputs**
  >
  > - The client confirms the Excel account list, municipality and route for each account, billing period, authorised portal access, storage destination, recipient mailbox and exception owner.
  > - For each new invoice, validate and store the PDF once. Save the transaction outcome, file reference and delivery status in the database before advancing the checkpoint. Use the saved checkpoint to resume an interrupted run.
  > - At the end of each run, report accounts collected, duplicates identified, portals still unavailable after retry, and deliveries awaiting follow-up. Reconcile every Excel input to a recorded outcome.
  > - Enable each municipality after testing a successful download, a portal outage and a repeat invoice. The repeat-invoice test should produce a duplicate record with **zero additional files or emails**.
  >
  > **Decisions still open** are the exact transaction and invoice-matching keys, how to recognise a revised invoice, the retry interval, who revisits outstanding accounts, the database/storage/email/SAP interfaces, and the reporting cut-off. One account can have several valid invoices in the same billing period, so retain a separate invoice-level matching rule.

  Choose **Answer** and paste this. It records the agreed retry and duplicate rules while leaving the technical decisions open.

  > **Confirmed decisions**
  >
  > - Follow the three agreed processing lanes. If a municipal portal is unavailable, **retry once**. If the second attempt also fails, record both attempts, leave the account outstanding for follow-up and continue with the next account.
  > - When an invoice is confirmed as a **duplicate**, record the result and link it to the original file. Skip repeat storage and email forwarding, save the checkpoint and continue. If the original email failed, track that as a separate delivery issue against the saved file.
  > - Track the SAP allocation handoff separately. A delay in SAP leaves the statement collection result intact.
  >
  > **Proposed rules and client inputs**
  >
  > - The client confirms the Excel account list, municipality and route for each account, billing period, authorised portal access, storage destination, recipient mailbox and exception owner.
  > - For each new invoice, validate and store the PDF once. Save the transaction outcome, file reference and delivery status in the database before advancing the checkpoint. Use the saved checkpoint to resume an interrupted run.
  > - At the end of each run, report accounts collected, duplicates identified, portals still unavailable after retry, and deliveries awaiting follow-up. Reconcile every Excel input to a recorded outcome.
  > - Enable each municipality after testing a successful download, a portal outage and a repeat invoice. The repeat-invoice test should produce a duplicate record with **zero additional files or emails**.
  >
  > **Decisions still open** are the exact transaction and invoice-matching keys, how to recognise a revised invoice, the retry interval, who revisits outstanding accounts, the database/storage/email/SAP interfaces, and the reporting cut-off. One account can have several valid invoices in the same billing period, so retain a separate invoice-level matching rule.
provenance: |
  wiki/to-be/transformation-decisions.md; wiki/to-be/overview.md; wiki/to-be/transaction-state-model.md; wiki/queries/open-questions.md
updatedBy: Cartographer
updatedAt: 2026-12-01T16:20:13.136+02:00
```

## Task records

```task-record chk_identity_domain_5de015
description: |
  Identify the business domain and process being documented.
answer: |
  McDonald’s South Africa municipal statement downloads; current CR057/UAT scope covers five municipal portals.
provenance: |
  wiki/as-is/overview.md
updatedBy: Reoagile Molete
updatedAt: 2026-11-20T10:58:06.325+02:00
```

```task-record chk_source_inventory_ef1e5c
description: |
  Record the source documents used to ground the current-process capture.
answer: |
  Signed CR057 change request and municipal statement-download UAT evidence were copied into wiki/raw/.
provenance: |
  wiki/raw/cr057-municipal-statements-signed.pdf; wiki/raw/cr057-uat-statement-downloads.pdf
updatedBy: Reoagile Molete
updatedAt: 2026-11-20T10:57:54.543+02:00
```

```task-record chk_process_frame_2ac698
description: |
  Capture the current trigger, flow, outcome, and scope boundary.
answer: |
  Nightly 22:00 checks five live portals, retrieves invoices, and reports outcomes; SAP capture, CC/GL allocation, and AP email are adjacent; 14 are CR scope.
provenance: |
  wiki/as-is/overview.md; wiki/as-is/scope.md; wiki/as-is/scheduling-and-triggers.md; wiki/as-is/exception-handling.md; wiki/as-is/business-rules.md; wiki/as-is/steps/03-search-account.md; wiki/as-is/steps/05-download-statement.md; wiki/as-is/portal-inventory.md; wiki/queries/open-questions.md
updatedBy: Cartographer
updatedAt: 2026-11-23T14:32:44.172+02:00
```

```task-record chk_systems_data_59b2e0
description: |
  Identify systems and business artifacts observed in the current process.
answer: |
  Current systems include five live portals, QA SQL Server, bot mailbox, invoice PDFs, StatementSummary, Excel report, and SAP vendor master for CC/GL lookup.
provenance: |
  wiki/entities/applications/; wiki/as-is/portal-inventory.md; wiki/as-is/overview.md; wiki/as-is/data-inputs-outputs.md; wiki/as-is/steps/
updatedBy: Cartographer
updatedAt: 2026-11-23T11:46:06.645+02:00
```

```task-record chk_compliance_policy_559e9c
description: |
  Capture current compliance, privacy, credential, logging, and audit obligations.
answer: |
  Central logging and download reporting are evidenced; retention, privacy, credential, and access controls need confirmation.
provenance: |
  wiki/as-is/compliance.md; wiki/queries/open-questions.md
updatedBy: Reoagile Molete
updatedAt: 2026-11-20T10:57:37.253+02:00
```

```task-record chk_metrics_mining_4a68c7
description: |
  Capture current volume, timing, backlog, and performance signals.
answer: |
  UAT passed TC001-TC012; production volume, timing, backlog, peaks, and SLA are not stated.
provenance: |
  wiki/as-is/metrics.md
updatedBy: Reoagile Molete
updatedAt: 2026-11-20T10:58:30.538+02:00
```

```task-record chk_pain_points_418631
description: |
  Capture current pain points and the reason for expanding portal coverage.
answer: |
  Limited portal coverage, portal variation, and manual retrieval effort motivate the requested expansion.
provenance: |
  wiki/as-is/pain-points.md; wiki/to-be/seeds.md
updatedBy: Reoagile Molete
updatedAt: 2026-11-20T10:58:27.477+02:00
```
