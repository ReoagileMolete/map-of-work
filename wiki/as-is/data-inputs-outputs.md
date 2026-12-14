---
friendly_name: Data inputs and outputs
generated:
  by: business-analysis/1.13.81
  at: 2026-12-09T11:51:02Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC005 to TC012
  - resource: /raw/sources/CR057 Cartographer Answers.xlsx
    title: Project answers — Checkpoint location, Checkpoint write and recovery, Finance report contents and delivery, Credential and log rules
  - resource: /raw/sources/CR057 Cartographer Answers.xlsx
    title: Portals — Municipality, Scope, URL and environment, Login, search and access
---

# Data Inputs and Outputs

## Municipality master Excel files

**Source / Destination:** Municipality master Excel files → municipal portals
**Format:** Excel workbook
**Transformation:** Provides portal/account information and passwords; this process document does not reproduce password values or detailed login/search steps.
**Consumed / Produced By:** The bot logs into the portal and checks for new invoices. FIRtech Support Desk supports access; staff use their own profiles and the portal audit trail reflects each individual's name.

## Account number and portal profile

**Source / Destination:** Municipality master Excel files and municipal portal
**Format:** Account and profile fields as maintained in the source workbooks
**Transformation:** Used by the bot to access the portal and check the relevant account for invoices.
**Consumed / Produced By:** Portal-check and invoice-retrieval steps; profile-specific details remain in the relevant master file.

## Municipal invoice

**Source / Destination:** Municipal portal to Accounts Payable
**Format:** Invoice file; workbook identifies PDF retrieval
**Transformation:** The bot retrieves an available invoice and emails it to Accounts Payable; the Accounts Payable bot picks it up downstream.
**Consumed / Produced By:** Invoice retrieval and email handoff.

## StatementSummary record

**Source / Destination:** SQL Server database, `StatementSummary` table
**Format:** Database record
**Transformation:** Captures Account Number, Municipality, Download Count, and Created Date/Time; checkpoint and production schema details remain as documented open items.
**Consumed / Produced By:** Download logging step and reporting.

## Finance summary

**Source / Destination:** Run results → Rita Sewraj and FIRtech Support Desk
**Format:** Summary report; exact file format not specified by the answer workbook
**Transformation:** Summarizes invoices downloaded and outstanding after the run.
**Consumed / Produced By:** Report-generation and report-delivery steps.
