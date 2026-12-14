---
friendly_name: Current business rules
generated:
  by: business-analysis/1.13.81
  at: 2026-12-09T14:22:51Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC006, TC007, TC008, TC009 and TC010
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
| BR-010 | The same nightly automation downloads the invoice PDFs and emails them to the configured bot mailbox. A separate process takes over after the email handoff. Downstream invoice processing and SAP CC/GL allocation are not prerequisites for sending the PDF. Evidence: user-confirmed, 9 December 2026; mailbox delivery is corroborated by User Acceptance Testing — TC010. |
| BR-011 | Flag all invoices for the same municipal account and month as possible duplicates regardless of amount, including invoices collected on earlier runs. McDonald’s Rentals reviews them; AP delivery and normal checkpoint advancement continue without waiting. An earlier invoice already sent is flagged without resending it solely because of the flag. Evidence: user decision, 2026-12-09; this is a requirement, not a deployment claim. |
