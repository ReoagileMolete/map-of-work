---
friendly_name: Current exception handling
generated:
  by: business-analysis/1.13.81
  at: 2026-12-09T11:51:02Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-municipal-statements-signed.pdf
    title: Change Request Document — exception handling and central logging requirement
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC008 to TC012
  - resource: /raw/sources/CR057 Cartographer Answers.xlsx
    title: Project answers — Portal retry, Partial run, Invoice validation
---

# Current Exception Handling

| Trigger | Current handling evidenced | Remaining detail |
|---|---|---|
| Failed portal action (login, search, or download) | Allow up to 60 seconds for the portal action. If it fails, wait 60 seconds and retry once. If it still fails, record an application/business exception with a description of the reason, notify the FIRtech Support Desk, and continue where possible. | The workbook states one retry and timings; portal-specific exception details remain recorded per occurrence. |
| Multiple invoices for the same account in the same month | Flag both invoices as possible duplicates for review, regardless of amount; do not assume an account has only one invoice per month. | Review owner, disposition, and checkpoint treatment while review is pending are not specified. |
| Other processing failure | Record a business exception with a description of the reason and notify the FIRtech Support Desk. | Detailed exception taxonomy is not specified here. |
| Account not found or no invoice available | UAT validates account search and invoice availability; no new invoice is a valid outcome. | Account-not-found classification and manual follow-up remain process details. |
| Download failure or unusable file | Failed portal action follows the one-retry rule. Incomplete, unreadable, password-protected, or other failure is recorded as a business exception with its reason. | Do not add unconfirmed portal-specific file-size rules to this process document. |
| Database connection or write failure | Database connection validation is tested before processing; record failure as a business exception with its reason and notify Support. | Transaction logging and recovery details remain open. |
| Mailbox or report email failure | Record the failure as a business exception with its reason and notify Support. | Bounce handling and rerun safety remain open. |
| Partial portal completion | After retry fails, record the exception and reason, notify Support, and continue to other portal work where possible. | No fixed run-completion deadline is set. |
