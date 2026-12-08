---
friendly_name: Current exception handling
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T12:18:17Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-municipal-statements-signed.pdf
    title: Change Request Document — exception handling and central logging requirement
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC008 to TC012
---

# Current Exception Handling

| Trigger | Current handling evidenced | Remaining detail |
|---|---|---|
| Failed portal login or invoice retrieval | Retry the portal attempt once. If the retry still fails, record the portal failure and reason, then continue to the next portal. | Retry delay and exact reason-code/detail fields are not stated. |
| Account not found or no invoice available | UAT validates account search and invoice availability; the not-downloaded result is represented in the daily report. | Confirm status codes and manual recovery. |
| Download failure or unusable file | A failed invoice retrieval is covered by the one-retry portal-attempt rule above. | Confirm PDF validation, duplicate-file, corrupt-file, and wrong-invoice handling. |
| Database connection or write failure | Database connection validation is tested before processing. | Confirm transaction logging and resume behavior after a failure. |
| Mailbox or report email failure | Email delivery and report distribution are tested. | Confirm bounce handling, alerting, and rerun safety. |
| Partial portal completion | After a failed portal attempt is retried once and the failure plus reason are recorded, processing continues to the next portal. | Confirm how the final report summarizes portal failures and retry attempts. |
