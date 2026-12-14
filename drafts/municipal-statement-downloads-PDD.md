<!-- pdd:doc header="Municipal Statement Downloads | Process Definition Document" footer="Confidential | McDonald’s South Africa" client="McDonald’s South Africa" author="FIRtech Business Analysis" date="23 November 2026" version="1.0" process="Municipal Statement Downloads" -->

<!-- pdd:section id=business-context sources=as-is/overview.md,as-is/pain-points.md,to-be/overview.md,to-be/benefits.md,queries/open-questions.md reproj=g6 -->
# 1. Business Context

This document covers nightly municipal invoice retrieval for McDonald’s South Africa. Today, the same automation checks five live portals, downloads newly available invoice PDFs and emails them to the configured bot mailbox. A separate process takes over after that handoff. Additional portals join the nightly operation after group UAT. The future design tracks delivery to the dedicated AP mailbox separately; mailbox pickup and SAP allocation remain downstream, and Finance receives a separate run summary.

## 1.1 Problem Statement

The current automated run checks five municipal portals nightly, while the expansion adds new portals. The available evidence identifies limited coverage, portal variation, and manual retrieval effort as the reasons for expansion. Production volume, failure rates, handling time, and quantified financial or compliance exposure have not been established.

## 1.2 Objectives

- Extend nightly invoice retrieval beyond the five live portals after the additions pass full-group UAT.
- Track collection requests by municipality, account number, and billing period; preserve account numbers as text and check the register before retrieving an invoice again.
- Retry once when a portal is unavailable; record persistent unavailability and continue to the next account.
- Save and link the correct invoice, then email it to the AP address for a separate bot to monitor and pick up for processing.
- Send Finance a separate collected/outstanding summary after each run and track the SAP allocation handoff separately from collection completion.

## 1.3 Expected Value

The future design extends portal coverage and makes account-level collection, invoice delivery, and outcomes more traceable. It separates collection from AP mailbox pickup, Finance reporting, and downstream SAP allocation, supporting clearer recovery and follow-up; quantified benefits and target thresholds remain unconfirmed. See Section 10 for measured targets and acceptance criteria.

[Refine section](delegate:refine-section?section=business-context)

<!-- pdd:section id=scope sources=as-is/scope.md,entities/applications/,to-be/overview.md,to-be/design-decisions.md,queries/open-questions.md reproj=g6 -->
# 2. Scope

**Current production scope.** The nightly run starts at 22:00 Africa/Johannesburg and checks five live portals: Johannesburg, Cape Town, eThekwini (Durban), Tshwane (Pretoria), and Ekurhuleni. The same run downloads newly available invoices for configured accounts, emails the PDFs to the configured bot mailbox, and sends a separate daily report. A separate process takes over after the invoice email handoff; SAP capture and CC/GL allocation are outside the nightly run.

**CR057 scope.** The expansion adds 14 portals, bringing the target to 19. The 14 additions are not live and are to be enabled together only after full-group user acceptance testing (UAT). Per-portal access, search, and retrieval details remain implementation inputs, not evidence of production readiness.

## 2.1 Process Identity

*Table 1. Process identity*

| Field | Value |
|---|---|
| Process name | Municipal Statement Downloads |
| Process group | Finance operations — municipal invoice retrieval |
| Process identifier | CR057 |
| Industry | Quick-service restaurants / multi-site operations |

## 2.2 Scope Boundaries

For CR057, collection is complete once the correct invoice PDF is saved and its link is recorded in the register. Sending the saved invoice to the dedicated Accounts Payable (AP) mailbox is in scope, but its delivery status is tracked separately. The Finance run summary is a separate output. Neither downstream mailbox pickup nor SAP processing holds collection open.

*Table 2. In-scope and out-of-scope boundaries*

| In Scope | Out of Scope |
|---|---|
| Read configured account numbers from the workbook as text and check the enabled municipal portals for newly available invoices. | Portal onboarding and configuration approval. These are release prerequisites, not steps in the nightly run. |
| Search the configured account, generate and retrieve the invoice, and validate that the PDF matches the account and billing period. If a portal is unavailable, retry once; if it remains unavailable, record the reason and continue. | Using a Finance mailbox as an invoice intake channel. |
| Check the register to avoid storing or forwarding an invoice again; save and link the correct PDF and record the collection outcome and checkpoint. | Downstream AP mailbox monitoring, invoice pickup, and processing by the separate bot. |
| Email the correct saved invoice to the dedicated AP mailbox and track delivery separately from collection. Track the SAP handoff separately; it does not delay collection completion. | SAP invoice capture and posting; cost-centre and general-ledger (CC/GL) allocation, including the downstream Action Center task and vendor-master update. |
| Send a separate post-run summary of collected and outstanding invoices to Finance and route technical failures to Automation Support. | Payments and the wider AP process. |

## 2.3 Systems and Applications

*Table 3. Systems and applications*

| System | Role in Process | Access Type |
|---|---|---|
| **UiPath Studio / Orchestrator** | Studio starts the first test manually; Orchestrator starts scheduled runs. | Manual test / scheduled RPA execution |
| **Municipal customer portals** | Provide account search, invoice generation, and retrieval for the enabled municipalities. | Browser UI |
| **Excel account workbook** | Supplies configured account numbers; read them as text to retain leading zeros. | File / workbook |
| **SQL Server register** | Selected for collection, duplicate, delivery, and checkpoint records. | Database access; production instance and schema remain open |
| **Restricted SharePoint document library** | Selected to store the original PDFs and provide their file references. | Microsoft 365 Graph API; production site, library and access groups remain open |
| **Microsoft 365 Graph API and dedicated AP mailbox** | Sends the saved invoice to AP for pickup by the separate bot. | Graph API; production mailbox identity and permissions remain open |
| **Microsoft 365 Graph API and Finance recipients** | Sends the separate run summary to Rita Sewraj and FIRtech Support Desk. | Graph API; production mail configuration and permissions remain open |

[Refine section](delegate:refine-section?section=scope)

<!-- pdd:section id=current-state sources=as-is/overview.md,as-is/process.bpmn,as-is/steps/,as-is/metrics.md,as-is/pain-points.md,as-is/scheduling-and-triggers.md reproj=g5 -->
# 3. Current State

The current automation checks five live municipal portals each night. The same run downloads newly available invoices and emails the PDFs to the configured bot mailbox. A separate process takes over after that handoff; downstream invoice processing, SAP capture, and CC/GL allocation are outside the nightly run. The daily report is a separate email to Rita Sewraj and FIRtech Support Desk.

## 3.1 Overview

At 22:00 Africa/Johannesburg, the scheduled run validates its database connection and loads the configured work for the five live portals and the prior checkpoint. It processes the accounts sequentially, compares invoice dates with the previous successful checkpoint, and downloads, logs, and emails newly available invoice PDFs. It sends the daily Excel report separately and updates the checkpoint according to the run outcome. The production SQL configuration and recovery setup remain implementation details. There is no fixed finish deadline.

## 3.2 Current Flow

*Table 4. Current process steps*

| # | Current step |
|---|---|
| 1 | Start the nightly scheduled run and validate the database connection. |
| 2 | Load the five current portal profiles, account work, and previous checkpoint. |
| 3 | Select the next configured portal/account and log into the portal. |
| 4 | Search the account and compare invoice dates with the previous successful login/checkpoint. |
| 5 | If no new invoice is available, record a not-downloaded/no-new-invoice outcome. |
| 6 | Select and download newly available invoices as PDFs. A failed login or retrieval is retried once; persistent failure is recorded and processing continues. |
| 7 | Record successful downloads in `StatementSummary` and email the invoice PDFs to the configured bot mailbox. The email is the handoff to the separate downstream process. |
| 8 | Repeat for remaining portal/account work; generate the daily Excel report distinguishing downloaded and not-downloaded accounts. |
| 9 | Email the daily report separately to Rita Sewraj and FIRtech Support Desk; update the last successful checkpoint according to the run outcome. |

## 3.3 Metrics

*Table 5. Current metrics and measurement methods*

| Metric | Current signal | Measurement method |
|---|---|---|
| Daily/monthly volume | Not stated; UAT expects configured municipalities/accounts to be processed. | Obtain production configuration or run history. |
| Transaction/run time | Not stated. | Obtain job or execution timing. |
| FTE count | Not stated; execution is performed by the UiPath process. | Confirm operating model. |
| Backlog/aging and peaks | Not stated. | Obtain report or queue history and confirm peak periods. |
| UAT outcome | TC001–TC012 recorded as PASS in supplied UAT evidence dated 15 July 2026. | Signed UAT evidence. |

## 3.4 Pain Points

*Table 6. Current pain points*

| Where | What breaks | Impact |
|---|---|---|
| Portal coverage | Current automated baseline covers five production portals; new portals are planned additions. | Manual retrieval remains necessary for the expanded scope. |
| Portal interaction | Portals vary in navigation and account-search behavior. | More setup and validation effort across portals. |
| Performance baseline | Production volumes, handling time, and failure rates are not stated. | Benefits and service targets cannot yet be quantified. |

```bpmn
<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" id="Definitions_municipal_invoice_download" targetNamespace="https://uipath.com/business-analysis/municipal-invoice-download">
  <bpmn:collaboration id="Collaboration_municipal_invoice_download">
    <bpmn:participant id="Participant_municipal_invoice_download" name="Municipal Invoice Download — Five Current Production Portals" processRef="Process_municipal_invoice_download" />
    <bpmn:participant id="Participant_downstream_invoice_processing" name="Separate downstream invoice processing" />
    <bpmn:messageFlow id="Message_invoice_pdf_handoff" name="Invoice PDF to configured bot mailbox" sourceRef="Task_email_invoice_pdf" targetRef="Participant_downstream_invoice_processing" />
  </bpmn:collaboration>
  <bpmn:process id="Process_municipal_invoice_download" isExecutable="false">
    <bpmn:laneSet id="LaneSet_current_process">
      <bpmn:lane id="Lane_automation" name="Automation runtime">
        <bpmn:flowNodeRef>Start_nightly_schedule</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_validate_database</bpmn:flowNodeRef><bpmn:flowNodeRef>Gateway_database_valid</bpmn:flowNodeRef><bpmn:flowNodeRef>End_database_failure</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_load_work_checkpoint</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_select_next_work</bpmn:flowNodeRef><bpmn:flowNodeRef>Gateway_work_remaining</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_compare_invoice_date</bpmn:flowNodeRef><bpmn:flowNodeRef>Gateway_new_invoice</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_record_no_new_invoice</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_email_invoice_pdf</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_generate_daily_report</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_email_daily_report</bpmn:flowNodeRef><bpmn:flowNodeRef>Gateway_report_email_sent</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_update_checkpoint</bpmn:flowNodeRef><bpmn:flowNodeRef>End_report_delivered</bpmn:flowNodeRef><bpmn:flowNodeRef>End_report_email_failure</bpmn:flowNodeRef>
      </bpmn:lane>
      <bpmn:lane id="Lane_municipal_portals" name="Municipal portals">
        <bpmn:flowNodeRef>Task_login_search_account</bpmn:flowNodeRef><bpmn:flowNodeRef>Gateway_login_successful</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_retry_portal_login</bpmn:flowNodeRef><bpmn:flowNodeRef>Gateway_retry_login_successful</bpmn:flowNodeRef><bpmn:flowNodeRef>Gateway_account_found</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_select_new_invoice</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_download_invoice</bpmn:flowNodeRef><bpmn:flowNodeRef>Gateway_download_successful</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_retry_invoice_retrieval</bpmn:flowNodeRef><bpmn:flowNodeRef>Gateway_retry_retrieval_successful</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_record_portal_failure</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_record_not_downloaded</bpmn:flowNodeRef>
      </bpmn:lane>
      <bpmn:lane id="Lane_data_reporting" name="Database and reporting">
        <bpmn:flowNodeRef>Task_log_successful_invoice</bpmn:flowNodeRef>
      </bpmn:lane>
    </bpmn:laneSet>
    <bpmn:startEvent id="Start_nightly_schedule" name="Nightly schedule — 22:00 Africa/Johannesburg"><bpmn:outgoing>Flow_schedule_validate</bpmn:outgoing><bpmn:timerEventDefinition><bpmn:timeCycle xsi:type="bpmn:tFormalExpression">R/PT24H</bpmn:timeCycle></bpmn:timerEventDefinition></bpmn:startEvent>
    <bpmn:serviceTask id="Task_validate_database" name="Validate database connection"><bpmn:incoming>Flow_schedule_validate</bpmn:incoming><bpmn:outgoing>Flow_validate_database</bpmn:outgoing></bpmn:serviceTask>
    <bpmn:exclusiveGateway id="Gateway_database_valid" name="Database connection valid?"><bpmn:incoming>Flow_validate_database</bpmn:incoming><bpmn:outgoing>Flow_database_valid</bpmn:outgoing><bpmn:outgoing>Flow_database_invalid</bpmn:outgoing></bpmn:exclusiveGateway>
    <bpmn:endEvent id="End_database_failure" name="Run ends — database unavailable"><bpmn:incoming>Flow_database_invalid</bpmn:incoming></bpmn:endEvent>
    <bpmn:serviceTask id="Task_load_work_checkpoint" name="Load five current portal work and last checkpoint"><bpmn:incoming>Flow_database_valid</bpmn:incoming><bpmn:outgoing>Flow_load_select</bpmn:outgoing></bpmn:serviceTask>
    <bpmn:serviceTask id="Task_select_next_work" name="Select next portal and account"><bpmn:incoming>Flow_load_select</bpmn:incoming><bpmn:incoming>Flow_portal_failure_next</bpmn:incoming><bpmn:incoming>Flow_not_downloaded_next</bpmn:incoming><bpmn:incoming>Flow_no_new_next</bpmn:incoming><bpmn:incoming>Flow_download_next</bpmn:incoming><bpmn:outgoing>Flow_select_work_gateway</bpmn:outgoing></bpmn:serviceTask>
    <bpmn:exclusiveGateway id="Gateway_work_remaining" name="Portal or account work remaining?"><bpmn:incoming>Flow_select_work_gateway</bpmn:incoming><bpmn:outgoing>Flow_work_remaining_yes</bpmn:outgoing><bpmn:outgoing>Flow_work_remaining_no</bpmn:outgoing></bpmn:exclusiveGateway>
    <bpmn:serviceTask id="Task_login_search_account" name="Log in and search account"><bpmn:incoming>Flow_work_remaining_yes</bpmn:incoming><bpmn:outgoing>Flow_login_result</bpmn:outgoing></bpmn:serviceTask>
    <bpmn:exclusiveGateway id="Gateway_login_successful" name="Portal login and search successful?"><bpmn:incoming>Flow_login_result</bpmn:incoming><bpmn:outgoing>Flow_login_success</bpmn:outgoing><bpmn:outgoing>Flow_login_failure_retry</bpmn:outgoing></bpmn:exclusiveGateway>
    <bpmn:serviceTask id="Task_retry_portal_login" name="Retry portal login and search once"><bpmn:incoming>Flow_login_failure_retry</bpmn:incoming><bpmn:outgoing>Flow_retry_login_result</bpmn:outgoing></bpmn:serviceTask>
    <bpmn:exclusiveGateway id="Gateway_retry_login_successful" name="Retry login and search successful?"><bpmn:incoming>Flow_retry_login_result</bpmn:incoming><bpmn:outgoing>Flow_retry_login_success</bpmn:outgoing><bpmn:outgoing>Flow_retry_login_failure</bpmn:outgoing></bpmn:exclusiveGateway>
    <bpmn:exclusiveGateway id="Gateway_account_found" name="Account found?"><bpmn:incoming>Flow_login_success</bpmn:incoming><bpmn:incoming>Flow_retry_login_success</bpmn:incoming><bpmn:outgoing>Flow_account_found</bpmn:outgoing><bpmn:outgoing>Flow_account_missing</bpmn:outgoing></bpmn:exclusiveGateway>
    <bpmn:serviceTask id="Task_record_portal_failure" name="Record portal failure and reason"><bpmn:incoming>Flow_retry_login_failure</bpmn:incoming><bpmn:incoming>Flow_retry_retrieval_failure</bpmn:incoming><bpmn:outgoing>Flow_portal_failure_next</bpmn:outgoing></bpmn:serviceTask>
    <bpmn:serviceTask id="Task_record_not_downloaded" name="Record account not found"><bpmn:incoming>Flow_account_missing</bpmn:incoming><bpmn:outgoing>Flow_not_downloaded_next</bpmn:outgoing></bpmn:serviceTask>
    <bpmn:serviceTask id="Task_compare_invoice_date" name="Compare invoice date with checkpoint"><bpmn:incoming>Flow_account_found</bpmn:incoming><bpmn:outgoing>Flow_compare_invoice_date</bpmn:outgoing></bpmn:serviceTask>
    <bpmn:exclusiveGateway id="Gateway_new_invoice" name="Invoice uploaded after checkpoint?"><bpmn:incoming>Flow_compare_invoice_date</bpmn:incoming><bpmn:outgoing>Flow_new_invoice_yes</bpmn:outgoing><bpmn:outgoing>Flow_new_invoice_no</bpmn:outgoing></bpmn:exclusiveGateway>
    <bpmn:serviceTask id="Task_record_no_new_invoice" name="Record no new invoice"><bpmn:incoming>Flow_new_invoice_no</bpmn:incoming><bpmn:outgoing>Flow_no_new_next</bpmn:outgoing></bpmn:serviceTask>
    <bpmn:serviceTask id="Task_select_new_invoice" name="Select newly uploaded invoice"><bpmn:incoming>Flow_new_invoice_yes</bpmn:incoming><bpmn:outgoing>Flow_select_download</bpmn:outgoing></bpmn:serviceTask>
    <bpmn:serviceTask id="Task_download_invoice" name="Retrieve invoice PDF"><bpmn:incoming>Flow_select_download</bpmn:incoming><bpmn:outgoing>Flow_download_check</bpmn:outgoing></bpmn:serviceTask>
    <bpmn:exclusiveGateway id="Gateway_download_successful" name="Invoice retrieval successful?"><bpmn:incoming>Flow_download_check</bpmn:incoming><bpmn:outgoing>Flow_download_success</bpmn:outgoing><bpmn:outgoing>Flow_download_failure_retry</bpmn:outgoing></bpmn:exclusiveGateway>
    <bpmn:serviceTask id="Task_retry_invoice_retrieval" name="Retry portal invoice retrieval once"><bpmn:incoming>Flow_download_failure_retry</bpmn:incoming><bpmn:outgoing>Flow_retry_retrieval_result</bpmn:outgoing></bpmn:serviceTask>
    <bpmn:exclusiveGateway id="Gateway_retry_retrieval_successful" name="Retry retrieval successful?"><bpmn:incoming>Flow_retry_retrieval_result</bpmn:incoming><bpmn:outgoing>Flow_retry_retrieval_success</bpmn:outgoing><bpmn:outgoing>Flow_retry_retrieval_failure</bpmn:outgoing></bpmn:exclusiveGateway>
    <bpmn:serviceTask id="Task_log_successful_invoice" name="Log successful invoice download"><bpmn:incoming>Flow_download_success</bpmn:incoming><bpmn:incoming>Flow_retry_retrieval_success</bpmn:incoming><bpmn:outgoing>Flow_log_to_invoice_email</bpmn:outgoing></bpmn:serviceTask>
    <bpmn:sendTask id="Task_email_invoice_pdf" name="Email invoice PDF to bot mailbox"><bpmn:incoming>Flow_log_to_invoice_email</bpmn:incoming><bpmn:outgoing>Flow_download_next</bpmn:outgoing></bpmn:sendTask>
    <bpmn:serviceTask id="Task_generate_daily_report" name="Generate daily invoice report"><bpmn:incoming>Flow_work_remaining_no</bpmn:incoming><bpmn:outgoing>Flow_report_email</bpmn:outgoing></bpmn:serviceTask>
    <bpmn:serviceTask id="Task_email_daily_report" name="Email daily invoice report"><bpmn:incoming>Flow_report_email</bpmn:incoming><bpmn:outgoing>Flow_report_email_check</bpmn:outgoing></bpmn:serviceTask>
    <bpmn:exclusiveGateway id="Gateway_report_email_sent" name="Daily report email sent?"><bpmn:incoming>Flow_report_email_check</bpmn:incoming><bpmn:outgoing>Flow_report_email_success</bpmn:outgoing><bpmn:outgoing>Flow_report_email_failure</bpmn:outgoing></bpmn:exclusiveGateway>
    <bpmn:serviceTask id="Task_update_checkpoint" name="Update last successful checkpoint"><bpmn:incoming>Flow_report_email_success</bpmn:incoming><bpmn:outgoing>Flow_checkpoint_complete</bpmn:outgoing></bpmn:serviceTask>
    <bpmn:endEvent id="End_report_delivered" name="Run ends — report delivered"><bpmn:incoming>Flow_checkpoint_complete</bpmn:incoming></bpmn:endEvent>
    <bpmn:endEvent id="End_report_email_failure" name="Run ends — report email failed"><bpmn:incoming>Flow_report_email_failure</bpmn:incoming></bpmn:endEvent>
    <bpmn:sequenceFlow id="Flow_schedule_validate" sourceRef="Start_nightly_schedule" targetRef="Task_validate_database" />
    <bpmn:sequenceFlow id="Flow_validate_database" sourceRef="Task_validate_database" targetRef="Gateway_database_valid" />
    <bpmn:sequenceFlow id="Flow_database_valid" sourceRef="Gateway_database_valid" targetRef="Task_load_work_checkpoint"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">valid</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_database_invalid" sourceRef="Gateway_database_valid" targetRef="End_database_failure"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">invalid</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_load_select" sourceRef="Task_load_work_checkpoint" targetRef="Task_select_next_work" />
    <bpmn:sequenceFlow id="Flow_select_work_gateway" sourceRef="Task_select_next_work" targetRef="Gateway_work_remaining" />
    <bpmn:sequenceFlow id="Flow_work_remaining_yes" sourceRef="Gateway_work_remaining" targetRef="Task_login_search_account"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">yes</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_work_remaining_no" sourceRef="Gateway_work_remaining" targetRef="Task_generate_daily_report"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">no</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_login_result" sourceRef="Task_login_search_account" targetRef="Gateway_login_successful" />
    <bpmn:sequenceFlow id="Flow_login_success" sourceRef="Gateway_login_successful" targetRef="Gateway_account_found"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">successful</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_login_failure_retry" sourceRef="Gateway_login_successful" targetRef="Task_retry_portal_login"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">failed</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_retry_login_result" sourceRef="Task_retry_portal_login" targetRef="Gateway_retry_login_successful" />
    <bpmn:sequenceFlow id="Flow_retry_login_success" sourceRef="Gateway_retry_login_successful" targetRef="Gateway_account_found"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">successful</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_retry_login_failure" sourceRef="Gateway_retry_login_successful" targetRef="Task_record_portal_failure"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">failed</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_account_found" sourceRef="Gateway_account_found" targetRef="Task_compare_invoice_date"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">found</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_account_missing" sourceRef="Gateway_account_found" targetRef="Task_record_not_downloaded"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">notFound</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_portal_failure_next" sourceRef="Task_record_portal_failure" targetRef="Task_select_next_work" />
    <bpmn:sequenceFlow id="Flow_not_downloaded_next" sourceRef="Task_record_not_downloaded" targetRef="Task_select_next_work" />
    <bpmn:sequenceFlow id="Flow_compare_invoice_date" sourceRef="Task_compare_invoice_date" targetRef="Gateway_new_invoice" />
    <bpmn:sequenceFlow id="Flow_new_invoice_yes" sourceRef="Gateway_new_invoice" targetRef="Task_select_new_invoice"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">afterCheckpoint</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_new_invoice_no" sourceRef="Gateway_new_invoice" targetRef="Task_record_no_new_invoice"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">notAfterCheckpoint</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_no_new_next" sourceRef="Task_record_no_new_invoice" targetRef="Task_select_next_work" />
    <bpmn:sequenceFlow id="Flow_select_download" sourceRef="Task_select_new_invoice" targetRef="Task_download_invoice" />
    <bpmn:sequenceFlow id="Flow_download_check" sourceRef="Task_download_invoice" targetRef="Gateway_download_successful" />
    <bpmn:sequenceFlow id="Flow_download_success" sourceRef="Gateway_download_successful" targetRef="Task_log_successful_invoice"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">successful</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_download_failure_retry" sourceRef="Gateway_download_successful" targetRef="Task_retry_invoice_retrieval"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">failed</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_retry_retrieval_result" sourceRef="Task_retry_invoice_retrieval" targetRef="Gateway_retry_retrieval_successful" />
    <bpmn:sequenceFlow id="Flow_retry_retrieval_success" sourceRef="Gateway_retry_retrieval_successful" targetRef="Task_log_successful_invoice"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">successful</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_retry_retrieval_failure" sourceRef="Gateway_retry_retrieval_successful" targetRef="Task_record_portal_failure"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">failed</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_log_to_invoice_email" sourceRef="Task_log_successful_invoice" targetRef="Task_email_invoice_pdf" />
    <bpmn:sequenceFlow id="Flow_download_next" sourceRef="Task_email_invoice_pdf" targetRef="Task_select_next_work" />
    <bpmn:sequenceFlow id="Flow_report_email" sourceRef="Task_generate_daily_report" targetRef="Task_email_daily_report" />
    <bpmn:sequenceFlow id="Flow_report_email_check" sourceRef="Task_email_daily_report" targetRef="Gateway_report_email_sent" />
    <bpmn:sequenceFlow id="Flow_report_email_success" sourceRef="Gateway_report_email_sent" targetRef="Task_update_checkpoint"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">sent</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_report_email_failure" sourceRef="Gateway_report_email_sent" targetRef="End_report_email_failure"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">failed</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_checkpoint_complete" sourceRef="Task_update_checkpoint" targetRef="End_report_delivered" />
  </bpmn:process>
</bpmn:definitions>
```

*Figure 1: Current BPMN process model showing the invoice email handoff and the separate daily report.*

[Open AS-IS diagram](delegate:open-diagram?which=as-is&anchor=current-state)

[Refine section](delegate:refine-section?section=current-state)

<!-- pdd:section id=target-state sources=to-be/overview.md,to-be/process.bpmn,to-be/bpmn-details.md,to-be/transformation-decisions.md,to-be/participants-and-lanes.md,to-be/events-and-triggers.md,to-be/activities.md,to-be/gateways-and-routes.md,to-be/message-and-timer-flows.md,to-be/data-objects.md,to-be/transaction-state-model.md,to-be/exception-handling.md,to-be/allocation-handoff.md,to-be/benefits.md,queries/open-questions.md,as-is/business-rules.md reproj=g15 -->
# 4. Future State

The expanded collection process reads account numbers from the municipality master workbook, logs into each configured portal, and collects newly available invoices. It checks the SQL Server register and stores valid invoice PDFs in the restricted SharePoint library. The required same-account, same-month check flags every invoice in the group even when amounts differ. McDonald’s Rentals reviews the flags separately; AP delivery and normal checkpoint advancement do not wait for validation (BR-015). The embedded process diagram does not yet show this review. It emails the saved invoice through Microsoft 365 Graph API to the dedicated AP mailbox and tracks delivery separately; a separate bot monitors the mailbox and picks up the invoice. The process continues through accounts, sends Finance a separate run summary, and tracks the SAP allocation handoff independently; SAP work does not gate collection completion. The five current portals remain the baseline, and the additional portals are enabled together only after full-group UAT.

## 4.1 Vision

The target workflow is coordinated by the UiPath workflow and Orchestrator, reads account numbers as text, and processes each municipality/account/billing-period transaction independently. It checks the SQL Server register, performs portal-specific search and download, validates duplicates, saves and links the correct PDF in the restricted SharePoint library, then emails it through Microsoft 365 Graph API to the dedicated AP mailbox; a separate mailbox-monitoring bot picks it up for processing. Finance receives a separate collected/outstanding run summary through Graph API, Automation Support receives technical-failure alerts, and the SAP allocation handoff is tracked separately without delaying collection completion. Product choices and owners are confirmed; portal-specific access, paths, mail identities/permissions, handoff contracts, and operational thresholds remain open.

```bpmn
<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" id="Definitions_municipal_invoice_collection" targetNamespace="https://uipath.com/business-analysis/municipal-invoice-collection">
  <bpmn:collaboration id="Collaboration_municipal_invoice_collection">
    <bpmn:participant id="Participant_collection" name="Municipal invoice collection" processRef="Process_collection" />
    <bpmn:participant id="Participant_ap_bot" name="AP mailbox monitoring bot" processRef="Process_ap_bot" />
    <bpmn:participant id="Participant_finance" name="Finance" />
    <bpmn:participant id="Participant_sap_handoff" name="Separate SAP allocation handoff" />
    <bpmn:participant id="Participant_support" name="Automation Support" />
    <bpmn:messageFlow id="Message_invoice_to_ap" name="Saved invoice email" sourceRef="Task_send_invoice_ap" targetRef="Start_ap_mailbox" />
    <bpmn:messageFlow id="Message_finance_summary" name="Collected and outstanding summary" sourceRef="Task_send_finance_summary" targetRef="Participant_finance" />
    <bpmn:messageFlow id="Message_sap_handoff" name="Separate SAP handoff" sourceRef="Task_save_invoice" targetRef="Participant_sap_handoff" />
    <bpmn:messageFlow id="Message_support_alert" name="Technical failure notification" sourceRef="Task_notify_support" targetRef="Participant_support" />
  </bpmn:collaboration>
  <bpmn:process id="Process_collection" isExecutable="false">
    <bpmn:laneSet id="LaneSet_collection">
      <bpmn:lane id="Lane_orchestration" name="Orchestration">
        <bpmn:flowNodeRef>Start_run</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_initialize</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_read_workbook</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_select_account</bpmn:flowNodeRef><bpmn:flowNodeRef>Gateway_accounts_remain</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_create_transaction</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_next_account</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_send_finance_summary</bpmn:flowNodeRef><bpmn:flowNodeRef>End_run_complete</bpmn:flowNodeRef>
      </bpmn:lane>
      <bpmn:lane id="Lane_portals_credentials" name="Portals and credentials">
        <bpmn:flowNodeRef>Task_access_portal</bpmn:flowNodeRef><bpmn:flowNodeRef>Gateway_portal_available</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_retry_portal</bpmn:flowNodeRef><bpmn:flowNodeRef>Gateway_portal_available_after_retry</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_search_download</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_validate_invoice</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_record_unavailable</bpmn:flowNodeRef>
      </bpmn:lane>
      <bpmn:lane id="Lane_tracking_storage_email" name="Tracking, storage, email, and reporting">
        <bpmn:flowNodeRef>Task_check_register</bpmn:flowNodeRef><bpmn:flowNodeRef>Gateway_already_collected</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_record_existing</bpmn:flowNodeRef><bpmn:flowNodeRef>Gateway_duplicate</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_record_duplicate</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_save_invoice</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_send_invoice_ap</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_record_delivery</bpmn:flowNodeRef><bpmn:flowNodeRef>Gateway_delivery_sent</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_retry_delivery</bpmn:flowNodeRef><bpmn:flowNodeRef>Task_notify_support</bpmn:flowNodeRef>
      </bpmn:lane>
    </bpmn:laneSet>
    <bpmn:startEvent id="Start_run" name="Collection run starts" />
    <bpmn:serviceTask id="Task_initialize" name="Initialize run and record source" />
    <bpmn:serviceTask id="Task_read_workbook" name="Read account workbook" />
    <bpmn:serviceTask id="Task_select_account" name="Select next account" />
    <bpmn:exclusiveGateway id="Gateway_accounts_remain" name="Accounts remain?" />
    <bpmn:serviceTask id="Task_create_transaction" name="Create or reuse account-period transaction" />
    <bpmn:serviceTask id="Task_check_register" name="Check register before retrieval" />
    <bpmn:exclusiveGateway id="Gateway_already_collected" name="Invoice already collected?" />
    <bpmn:serviceTask id="Task_record_existing" name="Record existing file and continue" />
    <bpmn:serviceTask id="Task_access_portal" name="Access portal; pause for OTP if required" />
    <bpmn:exclusiveGateway id="Gateway_portal_available" name="Portal available?" />
    <bpmn:serviceTask id="Task_retry_portal" name="Retry unavailable portal once" />
    <bpmn:exclusiveGateway id="Gateway_portal_available_after_retry" name="Available after retry?" />
    <bpmn:serviceTask id="Task_search_download" name="Search, generate, and download invoice" />
    <bpmn:serviceTask id="Task_validate_invoice" name="Validate downloaded invoice" />
    <bpmn:exclusiveGateway id="Gateway_duplicate" name="Invoice is duplicate?" />
    <bpmn:serviceTask id="Task_record_duplicate" name="Record duplicate and link existing file" />
    <bpmn:serviceTask id="Task_save_invoice" name="Save and link invoice; collection complete" />
    <bpmn:sendTask id="Task_send_invoice_ap" name="Email saved invoice to AP address" />
    <bpmn:serviceTask id="Task_record_delivery" name="Record AP delivery attempt" />
    <bpmn:exclusiveGateway id="Gateway_delivery_sent" name="AP email delivery sent?" />
    <bpmn:serviceTask id="Task_retry_delivery" name="Retry AP email from saved invoice" />
    <bpmn:serviceTask id="Task_record_unavailable" name="Record unavailable result and continue" />
    <bpmn:sendTask id="Task_notify_support" name="Notify Automation Support of technical failure" />
    <bpmn:serviceTask id="Task_next_account" name="Continue with next account" />
    <bpmn:sendTask id="Task_send_finance_summary" name="Send Finance collected and outstanding summary" />
    <bpmn:endEvent id="End_run_complete" name="Collection run complete" />
    <bpmn:sequenceFlow id="F_start_initialize" sourceRef="Start_run" targetRef="Task_initialize" />
    <bpmn:sequenceFlow id="F_initialize_read" sourceRef="Task_initialize" targetRef="Task_read_workbook" />
    <bpmn:sequenceFlow id="F_read_select" sourceRef="Task_read_workbook" targetRef="Task_select_account" />
    <bpmn:sequenceFlow id="F_select_accounts" sourceRef="Task_select_account" targetRef="Gateway_accounts_remain" />
    <bpmn:sequenceFlow id="F_accounts_yes" sourceRef="Gateway_accounts_remain" targetRef="Task_create_transaction"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">yes</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="F_accounts_no" sourceRef="Gateway_accounts_remain" targetRef="Task_send_finance_summary"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">no</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="F_transaction_register" sourceRef="Task_create_transaction" targetRef="Task_check_register" />
    <bpmn:sequenceFlow id="F_register_existing" sourceRef="Task_check_register" targetRef="Gateway_already_collected" />
    <bpmn:sequenceFlow id="F_collected_yes" sourceRef="Gateway_already_collected" targetRef="Task_record_existing"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">yes</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="F_collected_no" sourceRef="Gateway_already_collected" targetRef="Task_access_portal"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">no</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="F_existing_next" sourceRef="Task_record_existing" targetRef="Task_next_account" />
    <bpmn:sequenceFlow id="F_access_available" sourceRef="Task_access_portal" targetRef="Gateway_portal_available" />
    <bpmn:sequenceFlow id="F_portal_yes" sourceRef="Gateway_portal_available" targetRef="Task_search_download"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">yes</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="F_portal_no" sourceRef="Gateway_portal_available" targetRef="Task_retry_portal"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">no</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="F_retry_available" sourceRef="Task_retry_portal" targetRef="Gateway_portal_available_after_retry" />
    <bpmn:sequenceFlow id="F_retry_yes" sourceRef="Gateway_portal_available_after_retry" targetRef="Task_search_download"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">yes</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="F_retry_no" sourceRef="Gateway_portal_available_after_retry" targetRef="Task_record_unavailable"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">no</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="F_search_validate" sourceRef="Task_search_download" targetRef="Task_validate_invoice" />
    <bpmn:sequenceFlow id="F_validate_duplicate" sourceRef="Task_validate_invoice" targetRef="Gateway_duplicate" />
    <bpmn:sequenceFlow id="F_duplicate_yes" sourceRef="Gateway_duplicate" targetRef="Task_record_duplicate"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">yes</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="F_duplicate_no" sourceRef="Gateway_duplicate" targetRef="Task_save_invoice"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">no</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="F_duplicate_next" sourceRef="Task_record_duplicate" targetRef="Task_next_account" />
    <bpmn:sequenceFlow id="F_save_send" sourceRef="Task_save_invoice" targetRef="Task_send_invoice_ap" />
    <bpmn:sequenceFlow id="F_send_record_delivery" sourceRef="Task_send_invoice_ap" targetRef="Task_record_delivery" />
    <bpmn:sequenceFlow id="F_delivery_decide" sourceRef="Task_record_delivery" targetRef="Gateway_delivery_sent" />
    <bpmn:sequenceFlow id="F_delivery_yes" sourceRef="Gateway_delivery_sent" targetRef="Task_next_account"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">sent</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="F_delivery_no" sourceRef="Gateway_delivery_sent" targetRef="Task_retry_delivery"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">notSent</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="F_retry_send" sourceRef="Task_retry_delivery" targetRef="Task_send_invoice_ap" />
    <bpmn:sequenceFlow id="F_unavailable_notify" sourceRef="Task_record_unavailable" targetRef="Task_notify_support" />
    <bpmn:sequenceFlow id="F_notify_next" sourceRef="Task_notify_support" targetRef="Task_next_account" />
    <bpmn:sequenceFlow id="F_next_select" sourceRef="Task_next_account" targetRef="Task_select_account" />
    <bpmn:sequenceFlow id="F_summary_end" sourceRef="Task_send_finance_summary" targetRef="End_run_complete" />
  </bpmn:process>
  <bpmn:process id="Process_ap_bot" isExecutable="false">
    <bpmn:startEvent id="Start_ap_mailbox" name="Invoice available in AP mailbox"><bpmn:messageEventDefinition id="MessageDef_ap_invoice" /></bpmn:startEvent>
    <bpmn:serviceTask id="Task_ap_pickup" name="Monitor mailbox and pick up invoice for processing" />
    <bpmn:endEvent id="End_ap_picked_up" name="Invoice picked up for processing" />
    <bpmn:sequenceFlow id="F_ap_start_pickup" sourceRef="Start_ap_mailbox" targetRef="Task_ap_pickup" />
    <bpmn:sequenceFlow id="F_ap_pickup_end" sourceRef="Task_ap_pickup" targetRef="End_ap_picked_up" />
  </bpmn:process>
</bpmn:definitions>
```

*Figure 2: Future BPMN process model rendered from the confirmed target model.*

[Open TO-BE diagram](delegate:open-diagram?which=to-be&anchor=target-state)

## 4.2 Target Flow

The BPMN collection process follows the account workbook sequentially through the three agreed lanes. Separate collaboration participants represent AP mailbox pickup, the Finance summary recipient, the non-gating SAP allocation handoff, and Automation Support notification.

*Table 7. Future BPMN flow summary*

| # | Element and lane | Inputs and outputs | Route or exception |
|---|---|---|---|
| 1 | Start run, read workbook, select account — Orchestration | Run context and account numbers read as text; selected municipality/account/billing-period transaction | If no accounts remain, send the Finance summary and end the run. |
| 2 | Check register and existing invoice — Tracking, storage, email, and reporting | Transaction key and file/delivery status; existing invoice result or retrieval clearance | Existing invoice is linked; continue without repeat storage or email. |
| 3 | Access portal and apply retry — Portals and credentials | Portal URL, credential reference, search criteria; portal access result | Pause for OTP if needed; if unavailable, retry once, then record and continue to next account. |
| 4 | Search, generate, download, and validate — Portals and credentials | Municipality, account, billing period; invoice identity and duplicate result | Record/link duplicates to existing file; no repeat storage or forwarding. |
| 5 | Save/link invoice and deliver to AP — Tracking, storage, email, and reporting | Correct PDF and transaction; SharePoint reference and delivery state | Retry failed delivery from saved file; do not repeat a delivery already recorded as sent. |
| 6 | AP mailbox pickup — separate bot | Saved invoice email; invoice picked up for processing | Separate dependency, not part of the designed collection automation. |
| 7 | Finance summary, SAP handoff, support alert, run close | Collection outcomes and invoice context; summary, handoff, notification, final run result | Finance summary is separate; SAP is non-gating; technical failures go to Support and processing continues where possible. |

## 4.2.1 Future Work Details

### Orchestration lane

> Coordinates the collection run, account iteration, and run-level reporting.

**Trigger/event:** The first test is started manually from UiPath Studio; subsequent runs are scheduled in Orchestrator.
**Activities:** Initialize and record the run; read account numbers as text; select the next account; continue until the workbook is exhausted; send the Finance summary and close the run.
**Key gateway and outcomes:** Accounts remain? Yes routes to the next account transaction; no routes to Finance summary and run completion.
**Owner/participant:** UiPath collection workflow and Orchestrator; FIRtech Support Desk monitors scheduled runs and coordinates recovery.
**Flows from / to:** Run initiation and account workbook → account transaction processing → next-account loop or Finance summary and run completion.
**Inputs/messages:** Run context, source Excel workbook, and target billing period.
**Outputs/messages:** Account-level outcomes, run status, and a request to send the collected/outstanding summary.

| # | BPMN element | Element type | Description |
|---|---|---|---|
| 1 | Start_run; Task_initialize; Task_read_workbook | Start event; activities | Start the run, record its source, and read account numbers as text. |
| 2 | Task_select_account; Gateway_accounts_remain | Activity; gateway | Select the next account; yes continues processing and no proceeds to the Finance summary. |
| 3 | Task_next_account; Task_send_finance_summary; End_run_complete | Activities; end event | Continue account iteration, send the post-run summary, and close the collection run. |

### Portals and credentials lane

> Accesses each municipality portal, searches for the requested invoice, and routes portal unavailability through one retry.

**Trigger/event:** A transaction is ready for retrieval after the register check.
**Activities:** Retrieve the municipality URL and UiPath credential reference; access the portal; enter account and billing-period criteria; pause for authorised OTP entry when required; search, generate, and download the invoice; validate its identity.
**Key gateways and outcomes:** Portal available? Yes proceeds to search; no retries once. Available after retry? Yes proceeds; no records the reason and continues to the next account. Invoice duplicate? Yes records and links the existing file; no proceeds to storage.
**Owner/participant:** The collection workflow performs the portal interaction; Rita Sewraj owns portal profiles, account mappings, and portal-specific rules; municipal portals are external systems.
**Flows from / to:** Register check finds no collected invoice → portal access and retrieval → invoice validation or unavailable-result recording → next account.
**Inputs/messages:** Municipality, account number, billing period, portal URL, credential reference, search criteria, and authorised OTP when required.
**Outputs/messages:** Downloaded invoice and validation result, or recorded unavailable outcome.

| # | BPMN element | Element type | Description |
|---|---|---|---|
| 1 | Task_access_portal; Gateway_portal_available; Task_retry_portal; Gateway_portal_available_after_retry | Activities; gateways | Access the portal; if unavailable, retry once and route according to the second availability check. |
| 2 | Task_search_download; Task_validate_invoice; Gateway_duplicate | Activities; gateway | Enter the search criteria, generate and download the invoice, validate its identity, and determine duplicate status. |
| 3 | Task_record_unavailable; Task_next_account | Activities | Record a persistent portal outage and continue with the next account. |

### Tracking, storage, email, and reporting lane

> Checks the register, prevents duplicate storage and forwarding, saves and links correct invoices, and records delivery and reporting outcomes.

**Trigger/event:** A new account transaction is created or a downloaded invoice is ready for validation and persistence.
**Activities:** Check SQL Server for an existing invoice; record and link duplicates; save a new correct PDF to the restricted SharePoint library; email it through Microsoft 365 Graph API to the dedicated AP mailbox; record delivery and retry an outstanding send from the saved file; prepare the separate Finance summary.
**Key gateways and outcomes:** Invoice already collected? Yes links the existing file and continues; no proceeds to portal retrieval. Invoice duplicate? Yes records and links the existing file without repeat storage/forwarding; no proceeds to save. AP email delivery sent? Yes records sent; no retries from the saved file. A sent delivery is not repeated.
**Owner/participant:** FIRtech owns register and storage integrity; McDonald’s IT Team owns the AP mailbox and separate bot contract; Rita Sewraj owns Finance reporting; FIRtech Support Desk owns automation operations.
**Flows from / to:** Account transaction and portal result → register/file/delivery handling → next account; Finance summary after account processing; AP mailbox pickup after invoice email.
**Inputs/messages:** Transaction identity (municipality, account number, billing period), downloaded invoice, existing file/delivery status, and run outcomes.
**Outputs/messages:** SQL Server processing/delivery records, SharePoint file reference, AP invoice email, Finance run summary, and technical-failure notification.

| # | BPMN element | Element type | Description |
|---|---|---|---|
| 1 | Task_check_register; Gateway_already_collected; Task_record_existing | Activity; gateway; activity | Check for a prior invoice; link the existing invoice and continue without repeat storage or delivery. |
| 2 | Task_record_duplicate; Task_save_invoice | Activities | Record/link a duplicate without saving or forwarding it again; otherwise save and link the correct PDF, completing collection. |
| 3 | Task_send_invoice_ap; Task_record_delivery; Gateway_delivery_sent; Task_retry_delivery | Send task; activity; gateway; activity | Email the saved invoice to AP, record delivery state, and retry an outstanding send from the saved file; do not resend one already recorded as sent. |
| 4 | Task_notify_support; Task_send_finance_summary | Send tasks | Route technical-failure notification to Automation Support and send Finance its separate collected/outstanding summary. |

### Separate downstream participants

The collection bot emails each saved invoice to the dedicated AP mailbox and tracks delivery separately from collection. If sending fails, retry the outstanding delivery from the saved invoice; do not repeat a delivery already recorded as sent. The separate AP mailbox-monitoring bot picks up invoices for processing and is not part of this design. Finance receives a separate collected/outstanding summary after the run. SAP allocation is a non-gating downstream handoff owned by Amanda Ramosepele.

In the adjacent SAP process, the vendor-master lookup currently determines CC/GL allocation and raises a business exception when it cannot match. In the future, that mismatch creates a Rentals Action Center task for a Rentals Team user to select CC/GL. After submission, email Rental Team Lead Rita Sewraj to update the vendor master; include the vendor number, selected cost centre, and municipal account number. This downstream work does not delay collection completion.

## 4.3 What Changes

*Table 8. Current-to-future changes*

| Area | AS-IS | TO-BE | Why / How |
|---|---|---|---|
| Portal coverage | Five production portals. | Add the new portals as a group after full-group UAT. | Expand nightly coverage after a cohort release gate. |
| Persistent portal failure | One retry, then record failure and continue. | Retain and formalize one retry, failure reason, Operations/Support notification, checkpoint retention, and continuation. | Improves visibility while isolating portal failures. |
| Collection completion and checkpoint | Current checkpoint behavior is incompletely specified. | Mark collection complete and advance the applicable checkpoint when the correct PDF is saved and linked; track AP delivery separately, and keep SAP allocation non-gating. | Separates completed collection from delivery follow-up and downstream allocation. |
| Run outcomes | Daily report exists; failure-state detail is limited. | Continue where possible and end complete or partial based on recorded failures. | Makes partial completion explicit. |
| Invoice email and downstream work | The nightly bot downloads and emails new invoice PDFs to the configured bot mailbox. A separate process takes over after the email handoff; SAP capture and CC/GL allocation are outside the run. | The collection bot emails each saved invoice to the dedicated AP mailbox and tracks delivery separately; a separate bot picks it up. Finance gets a separate summary; SAP allocation remains non-gating. | Retains the invoice email handoff and makes delivery status separately traceable without bringing downstream processing into collection. |

The portal-specific implementation, data contracts, and operational thresholds must be finalized before build; the document records them as open items rather than assuming a design.

## 4.4 BPMN Work Summary

The process model includes one collection start, three collection lanes, account/register and duplicate gateways, one portal-unavailable retry route, invoice saving and AP delivery tracking, and a run-completion event. Its collaboration shows the separate AP mailbox-monitoring bot, Finance summary recipient, non-gating SAP handoff, and Automation Support notification. AP delivery is within collection; downstream mailbox pickup and SAP allocation are separate dependencies. Portal-specific access, mailbox identities and permissions, delivery/handoff contracts, and operating thresholds remain open.

[Refine section](delegate:refine-section?section=target-state)

<!-- pdd:section id=business-rules sources=as-is/business-rules.md,as-is/scheduling-and-triggers.md,as-is/exception-handling.md,queries/open-questions.md,to-be/business-rules.md,to-be/allocation-handoff.md reproj=g7 -->
# 5. Business Rules

Five portals are already live. New portals join after group UAT. The rules below distinguish current behavior from requirements for the expanded process.

*Table 9. Business rules*

| Rule ID | Description |
|---|---|
| BR-001 | Start at 22:00 Africa/Johannesburg every calendar day, including weekends and public holidays. No fixed completion deadline. Source: `CR057 Cartographer Answers.xlsx`, `Project answers` / Production schedule, and user clarification. |
| BR-002 | The current run checks five production-live portals sequentially; the future scope includes additions, enabled together only after full-group UAT. |
| BR-003 | Use the applicable portal checkpoint to identify newly available invoices. Begin collecting on go-live night; do not sweep the historical backlog. The exact initial checkpoint value and date comparison are implementation details. Source: `CR057 Cartographer Answers.xlsx`, `Project answers` / Backlog, First-run lookback and Checkpoint date. |
| BR-004 | Download newly available invoices for configured accounts. |
| BR-005 | The bot logs into each configured portal. Keep portal-specific login instructions and account details in the municipality master files, not in this document. Source: user clarification in §11. |
| BR-006 | Record successful invoice downloads with Account Number, Municipality, Download Count, and Created Date/Time; future record schema remains open. |
| BR-007 | The current daily report distinguishes downloaded and not-downloaded accounts for the execution date; future report detail remains open. |
| BR-008 | Use the term invoice consistently for each retrieved municipal invoice in process requirements, reports, and operating records. |
| BR-009 | In the separate SAP workflow, a vendor-master CC/GL mismatch creates a Rentals Action Center task. After submission, email Rental Team Lead Rita Sewraj to update the vendor master with the vendor number, selected cost centre, and municipal account number. |
| BR-010 | **Current:** The nightly bot downloads and emails invoice PDFs to the configured bot mailbox. A separate process takes over after that email; SAP allocation is not a prerequisite to sending it. Evidence: user confirmation, 9 December 2026; mailbox delivery is corroborated by UAT test TC010 (see [Current Business Rules — BR-010](../wiki/as-is/business-rules.md#current-business-rules)). **CR057 design:** Collection is complete when the correct PDF is saved and linked to its register entry. AP delivery is tracked separately; downstream mailbox pickup and SAP allocation do not gate the collection checkpoint. |
| BR-011 | Allow up to 60 seconds for each portal action; if it fails, wait 60 seconds and retry once. On repeat failure, record an application exception and its reason, notify FIRtech Support Desk, retain the applicable checkpoint, and continue where possible. Source: user clarification in §11. |
| BR-012 | When no new invoice is available, record the no-invoice outcome, leave the checkpoint unchanged, and continue to the next portal. |
| BR-013 | When a confirmed duplicate is recorded and linked to its existing file, do not store or forward it again; continue processing the next account. |
| BR-014 | If database or daily-report work fails, record the failure, continue where possible, and finish with a partial outcome; database unavailability uses run-log fallback and retains the affected checkpoint. |
| BR-015 | Flag every invoice for the same municipal account number and month as a possible duplicate for review, even if the amounts differ. Do not assume one invoice per account per month. The flag does not confirm an exact duplicate. McDonald’s Rentals reviews the flags without holding normal AP delivery or checkpoint advancement. Flag an already-sent invoice in the register without resending it solely because of the flag. Evidence: user decision, 9 December 2026; see `as-is/business-rules.md` (BR-011). |

[Refine section](delegate:refine-section?section=business-rules)

<!-- pdd:section id=data-model sources=entities/artifacts/,as-is/data-inputs-outputs.md,to-be/data-objects.md,queries/open-questions.md reproj=g4 -->
# 6. Data Model

The future process tracks seven logical records—Run, Transaction, Statement/Invoice, File, Delivery, Result, and Configuration. SQL Server is the selected register for processing and delivery statuses, and original invoice PDFs are stored in a restricted SharePoint document library. Microsoft 365 Graph API sends saved invoices to the dedicated AP mailbox and a separate collected/outstanding summary to Finance. Production SQL schema, SharePoint path/access groups, mailbox identities/permissions, and field-level privacy classifications remain open.

## 6.1 Entities

The future model uses seven logical records. These are process-level entities, not a finalized physical database schema.

| Entity | Description |
|---|---|
| Run | One record per automation start, including source Excel file, target billing period, start/end times, and overall status. |
| Transaction | One request per municipality, account number, and billing period; account numbers are read as text, and retries reuse the transaction. |
| Statement/Invoice | One document record linked to a transaction, with document type, municipal document number where available, issue date, and billing period. |
| File | A saved PDF reference linked to the document, including filename, SharePoint link, download time, and file fingerprint. |
| Delivery | A delivery record for the AP destination mailbox, status, send time, and email reference when available; retry uses the saved file. |
| Result | One attempt outcome linked to Run and Transaction: saved, duplicate, possible revision, unavailable, or failed; duplicates link to an existing file and failures retain a reason. |
| Configuration | Municipality portal URL, UiPath credential reference, storage location, and destination mailbox; secrets themselves are not stored here. |

## 6.2 Data Inputs and Outputs

*Table 10. Data inputs and outputs*

| Artifact | Source / Destination | Format | Consumed / Produced By |
|---|---|---|---|
| Account workbook | User-provided Excel workbook → collection process | Excel; account number read as text | Run initialization and account selection |
| Municipal invoice | Municipal portal → restricted SharePoint library | PDF | Portal retrieval, validation, and file storage |
| Processing and delivery records | Collection process ↔ SQL Server register | Seven logical record types; physical schema open | Transaction lookup, duplicate check, status tracking, audit, and reporting |
| AP delivery email | Collection process → dedicated AP mailbox | Microsoft 365 Graph API email with saved invoice | Collection bot; separate mailbox-monitoring bot picks it up |
| Finance run summary | Collection process → Finance recipients | Microsoft 365 Graph API summary; exact format open | Run close and Finance reporting |
| Portal access reference | Portal register and UiPath credential asset → municipal portals | URL and credential reference; secrets remain in asset | Portal access and account search |

## 6.3 Field-Level Data Dictionary

The fields below are those stated or required by the confirmed process design. Exact data types, mandatory status, and privacy classes are not established; authentication and account data require appropriate protection.

### Account Number
**Type:** Identifier. **Format / pattern:** Text; exact pattern not stated. **Valid values / range:** Configured municipal account. **Mandatory:** Required for account search. **Privacy class:** Not confirmed.

### PIN
**Type:** Authentication value. **Format / pattern:** Text; used for Johannesburg in the current portal baseline. **Valid values / range:** Credential value. **Mandatory:** Required for the documented Johannesburg search. **Privacy class:** Sensitive credential; formal classification and handling controls not confirmed.

### Municipality
**Type:** Name. **Format / pattern:** Text. **Valid values / range:** Configured municipality. **Mandatory:** Required to identify portal outcome. **Privacy class:** Not confirmed.

### Download Count
**Type:** Count. **Format / pattern:** Numeric format not stated. **Valid values / range:** Non-negative range not specified. **Mandatory:** Included in current `StatementSummary` record. **Privacy class:** Not confirmed.

### Created Date/Time
**Type:** Timestamp. **Format / pattern:** Format and time zone not stated. **Valid values / range:** Successful-download record timestamp. **Mandatory:** Included in current `StatementSummary` record. **Privacy class:** Not confirmed.

### Invoice Date
**Type:** Date. **Format / pattern:** Portal-provided; format not stated. **Valid values / range:** Compared with the portal checkpoint. **Mandatory:** Needed for the current documented new-invoice comparison. **Privacy class:** Not confirmed.

### Portal checkpoint
**Type:** Control state. **Format / pattern:** Data type and timestamp basis not confirmed. **Valid values / range:** Retain on no-invoice/failure; advance after successful download. **Mandatory:** Needed for future per-portal comparison. **Privacy class:** Not confirmed.

### Invoice file reference
**Type:** Artifact reference. **Format / pattern:** PDF filename/location pattern unconfirmed. **Valid values / range:** Reference to retrieved invoice. **Mandatory:** Required to locate the downloaded artifact; exact schema open. **Privacy class:** Not confirmed.

Additional decision-driving fields and privacy classifications remain open.

## 6.4 Data Flow and Lineage

| # | Data movement |
|---|---|
| 1 | The collection run records its Run ID and source workbook, then reads each required account number as text. |
| 2 | For each municipality, account number, and billing period, the process creates or reuses the transaction and checks SQL Server for an existing invoice/file. |
| 3 | The process retrieves the municipality URL and credential reference, searches the portal, and downloads the requested invoice; an unavailable portal is retried once before recording the outcome and moving on. |
| 4 | The downloaded invoice is validated against its municipality, account, period, and available document identity. A duplicate result links to the existing file; a possible revision is separately flagged. |
| 5 | A new correct PDF is saved in the restricted SharePoint library; its file reference and processing state are recorded in SQL Server. |
| 6 | The saved invoice is emailed through Microsoft 365 Graph API to the dedicated AP mailbox; delivery status is tracked separately and an outstanding send is retried from the saved file. |
| 7 | At run close, outcomes feed a separate collected/outstanding summary sent to Finance; SAP allocation handoff status remains independent of collection completion. |

## 6.5 Integrations

| Integration (System → System) | Fields passed | Connector / type | Endpoint + Auth |
|---|---|---|---|
| Orchestrator → UiPath collection workflow | Schedule and run inputs | UiPath Orchestrator scheduled execution; first test is manually started from Studio | Tenant/folder configuration and schedule remain to be confirmed |
| Collection workflow ↔ municipal portals | Configured municipality, account number and billing period | The bot logs into the portal and checks for newly available invoices | Detailed setup stays with the municipality master files and is not required in this PDD |
| Collection workflow ↔ SQL Server register | Run, transaction, invoice, file, delivery, result, and configuration records | SQL Server integration; physical schema/connection approach open | Production instance/schema and connection authentication remain to be confirmed |
| Collection workflow → SharePoint document library | Correct invoice PDF and file metadata/reference | Microsoft 365 Graph API; restricted document library | Site/library path and required Graph permissions remain to be confirmed |
| Collection workflow → AP mailbox, Rita Sewraj and FIRtech Support Desk | Saved invoice to AP; separate collected/outstanding summary to Rita and Support | Microsoft 365 Graph API email delivery | AP mailbox identity, Graph permissions and delivery evidence remain to be confirmed |
| Collection workflow → separate SAP allocation process | Saved invoice and available handoff context | Separate downstream handoff; transport details open | Recipient, payload, acknowledgment, and authentication remain to be confirmed |

[Refine section](delegate:refine-section?section=data-model)

<!-- pdd:section id=people sources=entities/people/ reproj=g5 -->
# 7. People

The user-confirmed ownership assignments cover process accountability, operations, portal profiles, AP mailbox, data/register, reporting, security, UAT, and the separate SAP handoff. Named contacts for mailbox delivery, OTP users, and alert routing remain open.

## 7.1 Roles and Personas

*Table 11. Human and system roles*

| Stakeholder | Responsibility |
|---|---|
| Rita Sewraj and Fundile Mgijima | Joint process/business owners and UAT/business validators; jointly own process scope, outcomes, acceptance, portal test acceptance, and release approval. |
| Rita Sewraj | Portal/profile owner for access, account mappings, and portal-specific rules; Finance reporting owner for recipients and outstanding-invoice follow-up; Rental Team Lead for adjacent vendor-master updates. |
| FIRtech Support Desk | Automation operations owner; monitors scheduled runs, coordinates recovery, and assists with queries. This is the same team as Automation Support. |
| McDonald’s IT Team | AP process/mailbox owner for the AP mailbox and separate mailbox-monitoring bot contract. |
| FIRtech | Data/register owner for the register, storage, data quality, and checkpoint integrity. |
| FIRtech and McDonald’s | Joint security/credential owners for credential governance and authorised access. |
| Amanda Ramosepele | SAP allocation owner for the separate downstream handoff. |
| Rentals Team | Validates tasks requiring validation, including selecting CC/GL in the adjacent Action Center task when vendor-master matching fails; broader UAT responsibility is unclear. |
| UiPath collection workflow and Orchestrator | Coordinate collection and scheduled execution; the first test starts manually from Studio. |
| AP mailbox-monitoring bot | Separate downstream bot monitors the AP mailbox and picks up invoices for processing. |
| Authorised portal user | Enters OTP when required; named users and the pause/resume arrangement remain open. |
| Rita Sewraj and FIRtech Support Desk | Receive the separate collected/outstanding Finance summary after each run. |
| Municipal portals | External systems used to search municipal accounts, generate invoices, and retrieve PDFs. |
| SQL Server register | System of record for transaction, processing, duplicate, delivery, and checkpoint status; production schema remains open. |
| Restricted SharePoint document library | Stores original invoice PDFs and provides file references; site/library path and access groups remain open. |
| Microsoft 365 Graph API | Sends saved invoices to AP and a separate collected/outstanding summary to Finance; mailbox identities and permissions remain open. |
| UiPath credential asset | Supplies a credential reference for portal access; credential values are not stored in the process register. |
| Finance | Receives the separate collected/outstanding summary and follows up on outstanding invoices; Rita Sewraj owns reporting. |
| SAP allocation process | Separate downstream process that uses vendor-master CC/GL allocation and may create the Rentals Action Center task; Amanda Ramosepele owns the handoff. |
| Reporting service | Sends the post-run Finance summary to Rita Sewraj and FIRtech Support Desk. The production mail configuration and delivery evidence are implementation inputs. |

[Refine section](delegate:refine-section?section=people)

<!-- pdd:section id=raci sources=entities/people/raci.md reproj=g4 -->
# 7.2 RACI

This RACI reflects the user-confirmed ownership assignments. The AP mailbox-monitoring bot is separate from collection delivery, Finance reporting, and the SAP allocation handoff. Rita Sewraj and FIRtech Support Desk receive the Finance summary. FIRtech Support Desk receives persistent portal-failure alerts; the alert channel remains an implementation detail.

### Coordinate and execute the collection run
**Responsible:** UiPath collection workflow and Orchestrator.
**Accountable:** Rita Sewraj and Fundile Mgijima, joint process/business owners.
**Consulted:** FIRtech Support Desk; Rentals Team.
**Informed:** Finance.

### Access portals and maintain portal profiles
**Responsible:** UiPath collection workflow for portal interaction; Rita Sewraj for portal/profile configuration.
**Accountable:** Rita Sewraj.
**Consulted:** FIRtech and McDonald’s security/credential owners; authorised portal users for OTP entry.
**Informed:** FIRtech Support Desk.

### Validate, save, and register an invoice
**Responsible:** UiPath collection workflow.
**Accountable:** FIRtech, data/register owner.
**Consulted:** Rita Sewraj and Fundile Mgijima; FIRtech Support Desk.
**Informed:** Finance reporting owner; AP process/mailbox owner when an invoice is ready for delivery.

### Send invoice to AP and support mailbox intake
**Responsible:** UiPath collection workflow sends the invoice; separate AP mailbox-monitoring bot monitors and picks it up.
**Accountable:** McDonald’s IT Team, AP process/mailbox owner.
**Consulted:** FIRtech; Rita Sewraj and Fundile Mgijima.
**Informed:** FIRtech Support Desk; Finance as required.

### Send the collected/outstanding Finance summary
**Responsible:** UiPath collection workflow and reporting service.
**Accountable:** Rita Sewraj, Finance reporting owner.
**Consulted:** Finance.
**Informed:** Rita Sewraj and FIRtech Support Desk receive the post-run Finance summary.

### Monitor scheduled runs and coordinate recovery
**Responsible:** FIRtech Support Desk.
**Accountable:** FIRtech Support Desk, automation operations owner.
**Consulted:** Rita Sewraj; FIRtech and McDonald’s security/credential owners; FIRtech data/register owner as applicable.
**Informed:** Rita Sewraj, Fundile Mgijima, and relevant stakeholders under the alerting contract.

### Govern credentials and authorised access
**Responsible:** FIRtech and McDonald’s security/credential owners.
**Accountable:** FIRtech and McDonald’s jointly.
**Consulted:** Rita Sewraj; FIRtech Support Desk; named authorised portal users.
**Informed:** Process/business owners under the access-governance policy.

### Complete the separate SAP allocation handoff
**Responsible:** SAP allocation process; Rentals Team selects CC/GL in the adjacent Action Center task; Rita Sewraj updates the vendor master as Rental Team Lead.
**Accountable:** Amanda Ramosepele, SAP allocation owner.
**Consulted:** Rita Sewraj; Rentals Team.
**Informed:** UiPath collection workflow; SAP delay or failure does not delay collection completion.

### Validate UAT and approve readiness
**Responsible:** Rita Sewraj and Fundile Mgijima as UAT/business validators; Rentals Team validates tasks requiring validation.
**Accountable:** Rita Sewraj and Fundile Mgijima jointly.
**Consulted:** Rentals Team; FIRtech Support Desk.
**Informed:** Relevant stakeholders; release-notification details remain open.

[Refine section](delegate:refine-section?section=raci)

<!-- pdd:section id=exceptions sources=as-is/exception-handling.md,queries/open-questions.md,to-be/exception-handling.md reproj=g4 -->
# 8. Exceptions and Error Handling

The collection process has confirmed retry, duplicate, and email-delivery outcomes; SAP allocation and mailbox pickup remain separate downstream work. Some portal-specific file-validation rules, retry timing, and database recovery details remain open.

## 8.1 Known Exceptions

*Table 12. Known exception handling*

| Exception | Trigger | AS-IS handling | TO-BE handling |
|---|---|---|---|
| Portal unavailable | The municipal portal cannot be accessed. | Existing operation retries a failure once; persistent-failure specifics are limited in current evidence. | Retry once; if still unavailable, record the reason and continue to the next account. |
| Invoice retrieval failure | Invoice download does not succeed. | Existing operation retries retrieval once; persistent-failure specifics are limited in current evidence. | Retry once; record persistent failure, notify Automation Support, retain the applicable checkpoint, and continue. |
| No new invoice | Search finds no invoice for the request. | Record a no-new-invoice/not-downloaded outcome. | Record the outcome, leave the checkpoint unchanged, and continue. |
| Confirmed exact duplicate | Register and file comparison identify the same previously collected PDF. | Current automated duplicate behavior is not established. | Link to the existing file; do not store or email an exact repeat again. Do not use this disposition for possible duplicates. |
| Possible duplicate invoices | Two or more invoices share the same municipal account number and month, even if their amounts differ. | A municipality issued two invoices for one account in the same month; automated flagging is not evidenced. | Flag every invoice for McDonald’s Rentals, including an earlier invoice if another arrives later. Continue normal AP delivery and checkpoint advancement without waiting. Do not discard an invoice or resend an already-sent invoice solely because of the flag. |
| AP email delivery failure | The saved invoice email is not sent successfully. | Current delivery retry details are not established by available evidence. | Track delivery separately and retry an outstanding delivery from the saved invoice; do not repeat delivery already recorded as sent. |
| Database/checkpoint failure | The register or checkpoint cannot be read or updated. | Connection is validated; recovery details are open. | Record failure where possible, retain the affected checkpoint, continue where possible, and finish with a partial outcome. |
| Finance summary failure | The post-run summary cannot be generated or delivered. | Current handling is not established by available evidence. | Record the reporting failure and finish with a partial outcome; retry policy remains open. |
| Separate SAP handoff failure | The downstream SAP process cannot receive or process the handoff. | SAP processing is adjacent. | Track separately; it does not delay collection completion. Handoff recovery remains open. |

## 8.2 Exception Data State Transitions

| Exception | Affected record | State on entry | State on resolution | State on terminal failure |
|---|---|---|---|---|
| Persistent portal failure | Transaction and run result | Portal attempt failed; checkpoint is unchanged. | Retry succeeds and normal collection continues. | Record reason, retain checkpoint, continue to next account, and report partial outcome. |
| No new invoice | Transaction/result | Search completed without a new invoice. | Record no-invoice outcome and continue. | Not a process failure; checkpoint remains unchanged. |
| Duplicate invoice | Result and existing File | Invoice matches an existing document/file. | Link duplicate result to the existing file; no new storage or email. | Record possible revision if the same official document number has a different PDF; matching details remain subject to sample validation. |
| AP delivery failure | Delivery and saved File | Saved invoice awaits successful email delivery. | Retry from saved file; record sent status and message reference when available. | Keep delivery outstanding for follow-up; do not change the collection-complete state. |
| Database/checkpoint failure | Transaction, checkpoint, and Run | Register read/write is unavailable or failed. | Recovery procedure is not confirmed. | Record failure where possible, retain checkpoint, and mark run partial. |
| Finance summary failure | Run/report | Summary generation or delivery failed. | Retry policy is not confirmed. | Record failure and finish partial. |
| Separate SAP handoff failure | Downstream SAP handoff | Invoice context is handed off or awaiting receipt. | Receipt/acknowledgment behavior is not confirmed. | Track in the adjacent process; collection completion is unaffected. |

## 8.3 HITL and Action Center Task Form Specifications

McDonald’s Rentals reviews all flagged invoices. The bot does not wait for validation: normal AP delivery and checkpoint advancement continue, subject to the existing collection and exception rules. If an earlier invoice has already been sent, flag it in the register without resending it solely because of the flag. This review is separate from the downstream Rentals Action Center task for CC/GL selection.

[Refine section](delegate:refine-section?section=exceptions)

<!-- pdd:section id=compliance sources=as-is/compliance.md,as-is/business-rules.md,to-be/business-rules.md,queries/open-questions.md reproj=g2 -->
# 9. Compliance and Regulatory

Available requirements call for centralized logging and monitoring; UAT includes successful-download database records, invoice email delivery, and daily outcome reporting. No specific regulatory framework, retention period, privacy classification, or access policy is stated in the available evidence.

## 9.1 Compliance Traceability Matrix

*Table 13. Requirements, enforcement, and evidence*

| Requirement / rule | Enforced at | Evidence retained |
|---|---|---|
| Centralized logging and monitoring requirement | Nightly run and per-portal outcome handling | Central log requirement is documented; exact fields and retention remain open. |
| BR-001 | Nightly schedule | Schedule/run timestamp; future schedule configuration is open. |
| BR-002 | Enabled portal selection and cohort release | Portal profile and full-group UAT approval evidence; retention is open. |
| BR-003 | Invoice-date comparison gateway | Invoice date and portal checkpoint; exact comparison details are open. |
| BR-004 | New-invoice download activity | Downloaded invoice file and outcome record; file evidence and retention are open. |
| BR-005 | Current account-search activity | Account Number and Johannesburg PIN usage per current UAT evidence; credential audit details are open. |
| BR-006 | Successful-download recording | `StatementSummary` fields: Account Number, Municipality, Download Count, Created Date/Time. |
| BR-007 | Current daily-report activity | Daily report differentiating downloaded and not-downloaded accounts; exact future contents are open. |
| BR-008 | Customer-facing terminology across requirements, reports, and operating records | Use of the term invoice in process requirements, reports, and operating records. |
| BR-009 | Separate SAP allocation workflow after a vendor-master CC/GL mismatch | The adjacent vendor-master lookup raises a business exception today; future evidence includes the Rentals Action Center selection and Rental Team Lead update request. |
| BR-010 | Current invoice email handoff; future collection completion and delivery tracking | UAT test TC010 corroborates delivery to the configured bot mailbox; the user confirmed on 9 December 2026 that the nightly run sends the email before downstream processing begins. For CR057, record the saved-and-linked PDF and track AP delivery separately. |
| BR-011 | Portal availability and one-retry route | Record attempt outcome and persistent failure reason, notify Automation Support, retain the checkpoint, and continue to the next account. |
| BR-012 | No-new-invoice gateway | No-invoice outcome and unchanged checkpoint record. |
| BR-013 | Confirmed duplicate outcome | Duplicate result linked to the existing file; no duplicate storage or email forwarding. |
| BR-014 | Database/report failure and run-outcome routes | Run-log failure record and partial run status; log location and retention are open. |
| BR-015 | Same-account, same-month invoice review | Record a possible-duplicate flag on every invoice in the group, even if amounts differ. Keep this distinct from the exact-repeat outcome. |

The evidence does not identify a named regulation or compliance window that can be mapped to a specific process task. The adjacent SAP allocation rule is not an in-scope nightly control.

## 9.2 Audit and Traceability

Current evidence includes a successful-download record with Account Number, Municipality, Download Count, and Created Date/Time, plus a daily report distinguishing downloaded and not-downloaded accounts. Future audit fields, portal-level attempt history, checkpoint before/after values, report delivery evidence, access controls, privacy classification, and retention obligations must be confirmed.

[Refine section](delegate:refine-section?section=compliance)

<!-- pdd:section id=kpis sources=to-be/benefits.md,to-be/kpis-and-monitoring.md,as-is/scheduling-and-triggers.md,as-is/exception-handling.md,queries/open-questions.md reproj=g4 -->
# 10. KPIs and Acceptance Criteria

Production baselines and target thresholds have not been supplied. The measures below are candidates for the process owner to approve; the only numeric process limits stated as requirements are the single retry and full-group UAT release gate.

## 10.1 KPIs

*Table 14. KPI targets and acceptance signals*

| KPI | Target / acceptance signal |
|---|---|
| Enabled portal coverage | Five portals are live; the additions join only after group UAT. |
| Portal completion | Report attempted, successful, no-invoice, and failed outcomes by portal for each run; numeric success-rate target not confirmed. |
| First-attempt and retry recovery | Measure first-attempt success and retry recovery separately; one retry maximum per login/search or retrieval failure. Target rate not confirmed. |
| Checkpoint correctness | No-invoice or failed portal retains prior checkpoint; checkpoint advances after successful download. |
| Persistent portal failures | Record portal and reason, notify Operations/Support, and continue to the next portal; numeric tolerance and notification SLA not confirmed. |
| Run duration and portal duration | Capture actual run and portal duration for monitoring. There is no fixed run completion deadline. |
| Daily report delivery | Send the summary after the run to Rita Sewraj and FIRtech Support Desk. Record the delivery outcome. |
| Database/reporting failures | Record failures and finish partial where applicable; numeric tolerance and recovery targets not confirmed. |

## 10.2 Acceptance Criteria

- The five live portals remain in production. Enable the additional portals together only after the group passes UAT.
- Each enabled portal is processed sequentially and its outcome is represented in the run results.
- A login/search failure and invoice retrieval failure each receive no more than one retry.
- Persistent portal failure is recorded with a reason, triggers Operations/Support notification, retains that portal's checkpoint, and does not prevent processing the next portal.
- A no-new-invoice result is recorded, does not advance the portal checkpoint, and continues to the next portal.
- Verify that saving and linking the correct invoice advances the applicable checkpoint and that AP delivery is tracked separately. Pending Rentals review does not block either action, and downstream mailbox pickup and SAP allocation do not gate collection completion. When a later invoice triggers a flag, verify that the earlier invoice is flagged without a second AP email for that already-sent invoice.
- Database or daily-report failure is recorded; processing continues where possible and the run ends partial.
- Verify that the run starts at 22:00 South Africa time every day, including weekends and public holidays. There is no fixed finish deadline.
- Verify that a failed portal action has a 60-second timeout, followed by a 60-second wait and one retry. Verify the failure reason and Support notification if the retry fails.
- Verify that two invoices for one municipal account in the same month are both flagged for review even when their amounts differ; also test a second invoice arriving on a later run and a confirmed exact repeat.
- Verify that the post-run Finance summary is sent to Rita Sewraj and FIRtech Support Desk.

[Refine section](delegate:refine-section?section=kpis)

<!-- pdd:section id=assumptions-risks sources=queries/,as-is/scope.md,as-is/scheduling-and-triggers.md,as-is/exception-handling.md,as-is/data-inputs-outputs.md,to-be/allocation-handoff.md reproj=g6 -->
# 11. Assumptions, Constraints, Dependencies and Risks

The portal scope, run schedule, retry policy, Finance recipients and go-live collection boundary are recorded. In the current process, the nightly run downloads and emails the PDFs; downstream processing starts after that handoff. In the CR057 design, McDonald’s Rentals owns possible-duplicate review; validation does not hold AP delivery or checkpoint advancement (§8.3). The remaining configuration, access and UAT needs are implementation and release actions, not requests to reconfirm the current handoff.

## 11.1 Assumptions

| Assumption | Detail |
|---|---|
| Future portal cohort | The additional portals are enabled together only after full-group UAT. |
| Portal sequence | The future process continues sequential portal processing as in the evidenced current workflow; final configured order remains to be confirmed. |
| Independent portal state | Each portal has an independently managed checkpoint in the selected SQL Server register; production instance/schema and checkpoint details remain open. |
| AP delivery and adjacent processing | The collection bot emails each correct saved invoice to the AP mailbox and tracks delivery separately; a separate bot monitors and picks it up. SAP allocation and mailbox pickup do not gate collection completion. |
| Candidate measures | Portal success, retry recovery, run duration, and partial outcomes may be measured; numeric targets require approval. |

## 11.2 Constraints

| Constraint | Detail |
|---|---|
| Scope | Nightly municipal invoice retrieval, validation, selected SQL Server register, restricted SharePoint PDF storage, AP invoice email delivery, and separate Finance summary. AP mailbox monitoring/pickup and SAP capture/CC/GL allocation remain downstream. |
| Current and future coverage | Five portals are current production scope; additional portals are enabled together after group UAT. |
| Retry policy | One retry for portal login/search failure and one retry for invoice retrieval failure. |
| Checkpoint rule | Retain the checkpoint for no-invoice and failed outcomes; advance after a successful invoice is saved and linked, independently of AP mailbox pickup or SAP allocation. AP delivery is separately tracked. |
| Portal access | The bot logs into each configured portal. Keep account details and access instructions in the municipality master files, not this PDD. FIRtech Support Desk staff use individual profiles, so the portal audit trail identifies who logged in. |
| File and processing exceptions | Record other processing failures as business exceptions with a reason. Do not treat a same-account, same-month flag as a confirmed duplicate. |
| Schedule and reporting | Start nightly at 22:00 South Africa time, including weekends and public holidays, with no fixed finish deadline. Send the post-run Finance summary to Rita Sewraj and FIRtech Support Desk. |
| First run | Start collecting on go-live night. No backlog sweep is required. |
| Retention and audit period | Not confirmed. |

Portal-specific access instructions, passwords, workload sizing and privacy classification are not required in this PDD. An account may have no new invoice, one invoice or multiple invoices in a month. On a failed portal action, wait 60 seconds and retry once; on repeat failure, record an application exception with its reason and notify FIRtech Support Desk (see BR-011).

## 11.3 Dependencies

| Dependency | Type (hard/soft) | Detail |
|---|---|---|
| Approved portal/account master data | Hard | Rita Sewraj owns portal/profile configuration; the client supplies approved site/account mappings, authentication/search rules, credential references, and profiles before each portal is enabled. |
| UAT and cohort approval | Hard | Rita Sewraj and Fundile Mgijima jointly own UAT/business validation and release approval; all additions pass full-group UAT before being enabled together. Evidence location remains open. |
| Portal availability and authorized access | Hard | Municipal portals and valid approved credentials must be available for scheduled checks. Rita owns portal profiles; FIRtech and McDonald’s jointly govern security/credentials. Named OTP users and access prerequisites remain open. |
| Checkpoint and run-log persistence | Hard | FIRtech owns the data/register; the selected system is SQL Server. Production instance/schema, fallback run-log location, and outage handling remain to be confirmed. |
| Invoice storage and AP delivery | Hard | Restricted SharePoint document library and Microsoft 365 Graph API are selected; site/library path, mailbox identity, Graph permissions, and delivery recipients remain open. McDonald’s IT Team owns the AP mailbox. |
| Finance reporting and technical notifications | Hard | Rita Sewraj and FIRtech Support Desk receive the Finance summary. FIRtech Support Desk receives failure alerts and owns operational recovery. Exact delivery configuration and evidence are implementation details. |
| Separate AP mailbox monitoring and SAP allocation | Soft | The separate AP bot picks up emailed invoices; Amanda Ramosepele owns the SAP allocation handoff. Neither downstream activity gates collection completion or checkpoint advancement. |

## 11.4 Risks

| Risk | Mitigation |
|---|---|
| New-portal credentials, account mappings, or search rules are incomplete. | Rita owns portal/profile configuration; gate enablement on approved portal profiles and full-group UAT. |
| Checkpoint persistence or first-run lookback is misconfigured. | Confirm SQL Server checkpoint authority, initial value, write boundary, and replay behavior before implementation acceptance. |
| Portal variation or outages cause incomplete retrieval. | Preserve the confirmed single retry, log and notify persistent failures, continue other portals, and report per-portal outcomes. |
| Downloaded files are duplicated, incomplete, or retained without approved policy. | Define acceptance validation, duplicate detection, restricted SharePoint access, privacy, and retention before production. |
| Reporting, alerting, or run-log contracts are unavailable. | Confirm recipients, service contracts, SQL Server fallback availability, and partial-run reporting in UAT. |
| Unapproved KPI thresholds or unresolved operational details delay acceptance. | Approve measurable production targets and close technical interface details before release; assigned process, data, security, and operations owners are listed in Section 7. |

[Refine section](delegate:refine-section?section=assumptions-risks)

<!-- pdd:section id=glossary sources=entities/ reproj=g1 -->
# 12. Glossary
In the CR057 design, an invoice can be downloaded before collection is complete, and collection can be complete before the invoice is emailed to Accounts Payable (AP). The separate mailbox bot picks up the invoice after that email handoff.

*Table 15. Glossary*

| Term | Definition |
|---|---|
| AP delivery | In CR057, emailing the saved invoice to the AP mailbox and recording the send outcome. A recorded send does not confirm pickup or processing. |
| AP mailbox | The dedicated Accounts Payable mailbox that receives saved invoices from the CR057 collection bot. |
| AP mailbox pickup | Retrieval of an emailed invoice by the separate mailbox-monitoring bot for downstream processing. Pickup is not required for collection to be complete. |
| Automation Support | The FIRtech Support Desk, which monitors scheduled runs and coordinates recovery. |
| Checkpoint | A saved progress marker for a portal, used to identify newly available invoices. In CR057, it advances when the correct invoice PDF is saved and linked in the register. It stays unchanged when no new invoice is found or retrieval fails. |
| Collection complete | In CR057, the correct invoice PDF has been saved and its file link recorded in the register. AP delivery, mailbox pickup, and SAP allocation are not prerequisites. |
| Confirmed exact duplicate | An invoice verified to be the same PDF as one already collected. The process links to the existing file instead of storing or emailing it again. |
| Daily download report | The current Excel report showing which accounts had an invoice downloaded and which did not for the run date. |
| Downloaded invoice | A municipal invoice PDF retrieved from a portal. Retrieving the PDF is not enough to complete collection in CR057. |
| Finance run summary | The CR057 post-run report of collected and outstanding invoices. It is sent separately from the invoice email to AP. |
| Group UAT (User Acceptance Testing) | Business testing of all additional portals as a group. The additions are enabled together only after the group passes UAT. |
| Login/search failure | An unsuccessful portal login or account search. The process retries once. |
| Microsoft 365 Graph API | The interface selected in CR057 to send saved invoices to AP and the separate run summary to Finance. |
| Municipal portal | A municipality’s online service used to find configured accounts and retrieve invoices. |
| Nightly run | One scheduled execution that checks enabled portals in their configured order and reports the outcomes. |
| No-new-invoice outcome | The search succeeded but found no newly available invoice after the checkpoint. This is not a failure, and the checkpoint stays unchanged. |
| OTP (one-time password) | A code entered by an authorised user when a municipal portal requires it. |
| Partial run | A CR057 run with a recorded failure, such as a persistent portal, database, or reporting failure. Other work continues where possible. |
| Persistent portal failure | A portal access, search, or retrieval failure that remains after one retry. The process logs the reason, notifies Automation Support, and leaves the affected checkpoint unchanged. |
| Portal sequence | The configured order in which the nightly run checks enabled municipal portals. |
| Possible duplicate | A review flag for every invoice sharing the same municipal account number and month, even if amounts differ. The flag is not proof of an exact duplicate and does not hold up normal AP delivery or checkpoint advancement. |
| Register | The SQL Server record of CR057 collection outcomes, saved invoice links, delivery status, and checkpoints. The PDFs themselves are stored in SharePoint. |
| Retrieval failure | An unsuccessful attempt to download the invoice PDF. The process retries once. |
| SAP allocation (CC/GL) | The separate downstream assignment of a cost centre (CC) and general ledger (GL) account, using the SAP vendor master. It does not determine whether collection is complete. |
| `StatementSummary` | The SQL Server table that logs successful downloads with the account number, municipality, download count, and creation date and time. It feeds the daily download report. |
| UiPath Orchestrator | The UiPath service that starts scheduled runs of the collection workflow. |

[Refine section](delegate:refine-section?section=glossary)

<!-- pdd:section id=next-steps sources=queries/open-questions.md,as-is/business-rules.md reproj=g4 -->
# 13. Next Steps

The current-process baseline covers the five live portals, including download and email of invoices by the nightly run and the separate process that takes over after the email handoff. The supplied answers on schedule, retry, Finance recipients, and go-live collection are recorded. For CR057, keep the additions separate until group UAT is complete and use the municipality master files for portal and account configuration.

| Area | Remaining decision or action |
|---|---|
| Possible duplicate review | Include the Rentals review and non-blocking AP delivery and checkpoint behavior in UAT, including a later invoice that flags an already-sent invoice without resending it. |
| Production setup | Confirm the SQL schema and fallback log, restricted SharePoint location and access, and AP mailbox permissions and delivery evidence. |
| UAT | Rita Sewraj and Fundile Mgijima jointly approve group UAT for the additions. Include a same-account, same-month pair with different amounts and verify both are flagged. Retain the evidence and sign-off before enabling the additions. |

[Refine section](delegate:refine-section?section=next-steps)

<!-- pdd:section id=appendix-a sources=derived reproj=g1 -->
# Appendix A: Process Map and Diagrams

Section 3.4 shows today's five-portal process, including the invoice email handoff to the separate downstream process. Section 4.1 shows the CR057 design.

- Future process model: BPMN 2.0 source `to-be/process.bpmn`, embedded in Section 4.1.
- Current process model: BPMN 2.0 source `as-is/process.bpmn`, embedded in Section 3.4.

<!-- doc:placeholder kind="integration-diagram" -->
> [!NOTE]
> **Integration Diagram Placeholder**
> After interface owners and delivery contracts are confirmed, add a sequence diagram showing nightly orchestration, municipal portals, checkpoint and run-log persistence, invoice email and the separate Finance report, and the non-gating SAP handoff in the CR057 design.

[Refine section](delegate:refine-section?section=appendix-a)