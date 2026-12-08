---
friendly_name: Email statement
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T10:59:12Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC010 statement email delivery
---

# Email Invoice

**Actor:** Automation runtime and bot mailbox.

**Applications:** Configured email service and bot mailbox.

**Screens / UI surfaces:** Mailbox and message delivery surface; technology is not stated.

**Inputs:** Successfully downloaded invoice PDF.

**Outputs:** Invoice PDF emailed to the configured bot mailbox.

**Decision points:** UAT expects successful delivery for downloaded statements.

**Exceptions noted:** Attachment, mailbox, bounce, and send-failure handling are not detailed.

**Estimated time:** Not stated.
