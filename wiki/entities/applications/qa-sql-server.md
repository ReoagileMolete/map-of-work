---
type: Application
friendly_name: QA SQL Server
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T10:34:24+02:00
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC002, TC009 and TC011
---

# QA SQL Server

## Purpose

Provide the database connection used to validate and record the statement-download process.

## How it is used

UAT validates a successful connection before processing begins. Successful downloads are recorded in the `StatementSummary` table with Account Number, Municipality, Download Count, and Created Date/Time. The production database and schema ownership remain open items.
