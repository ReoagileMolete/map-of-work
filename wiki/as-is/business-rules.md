---
friendly_name: Current business rules
generated:
  by: business-analysis/1.13.81
  at: 2026-12-09T11:37:56Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC006, TC007, TC008 and TC009
---

# Current Business Rules

| Rule ID | Description |
|---|---|
| BR-001 | The process starts nightly at 22:00 Africa/Johannesburg time. No fixed completion deadline is established; future calendar-day/holiday scheduling remains an operating setting to confirm. |
| BR-002 | The five existing production-live municipal portals are checked sequentially; additional portals in the municipality inventory are new expansion scope, not current live behavior. |
| BR-003 | The invoice date is compared with the previous successful login/checkpoint to identify newly uploaded invoices. |
| BR-004 | Newly available invoices are downloaded for the configured accounts. |
| BR-005 | Johannesburg account searches use Account Number and PIN according to the UAT evidence. |
| BR-006 | A successful invoice download is recorded with Account Number, Municipality, Download Count, and Created Date/Time. |
| BR-007 | The daily report distinguishes downloaded and not-downloaded accounts for the execution date. |
| BR-008 | Refer to each retrieved municipal invoice as an invoice in process requirements, reports, and operating records. |
| BR-009 | In the adjacent SAP invoice-capture process, cost-centre and GL account allocation is looked up in the SAP vendor master; if no match is found, a business exception is raised. |
| BR-010 | The nightly portal process checks for new invoices independently; AP email is sent in the adjacent process only after a person manually inputs the cost-centre and GL allocation. |
| BR-011 | If two invoices are found for the same account number in the same month, flag both as possible duplicates for review regardless of amount; do not assume an account has only one invoice per month. Evidence: user-stated, 2026-12-09. |
