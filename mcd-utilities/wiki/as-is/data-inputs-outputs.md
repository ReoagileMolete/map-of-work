---
friendly_name: Data inputs and outputs
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T10:59:12Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC005 to TC012
---

# Data Inputs and Outputs

## Municipality configuration

**Source / Destination:** Configuration used by the automation
**Format:** Not stated
**Transformation:** Supplies municipality, portal, and credential references
**Consumed / Produced By:** Process launch and municipality-processing steps

## Account number and PIN

**Source / Destination:** Configured account data and municipal portal
**Format:** Text values; PIN applies to Johannesburg in the documented rule
**Transformation:** Used to search for the correct municipal account
**Consumed / Produced By:** Account-search step and portal

## Municipal invoice

**Source / Destination:** Municipal portal to bot mailbox/downstream processing
**Format:** PDF
**Transformation:** Downloaded when the invoice date is after the previous successful login/checkpoint
**Consumed / Produced By:** Invoice-download and email-delivery steps

## StatementSummary record

**Source / Destination:** QA SQL Server database, `StatementSummary` table
**Format:** Database record
**Transformation:** Captures Account Number, Municipality, Download Count, and Created Date/Time
**Consumed / Produced By:** Download logging step and reporting

## Daily Municipality Statement Download Report

**Source / Destination:** Excel report emailed to McDonald’s recipients
**Format:** Excel
**Transformation:** Summarizes downloaded and not-downloaded accounts for the execution date
**Consumed / Produced By:** Report-generation and report-email steps
