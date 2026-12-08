---
friendly_name: Email daily report
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T10:39:10+02:00
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC012 report email distribution
---

# Email Daily Report

**Actor:** Automation runtime and configured McDonald’s recipients.

**Applications:** Configured email service.

**Screens / UI surfaces:** Recipient mailbox; technology is not stated.

**Inputs:** Generated Excel report and recipient list.

**Outputs:** Daily report email with the Excel report attached.

**Decision points:** UAT expects successful email delivery with the attachment.

**Exceptions noted:** Recipient, attachment, bounce, and send-failure handling are not detailed.

**Estimated time:** Not stated.
