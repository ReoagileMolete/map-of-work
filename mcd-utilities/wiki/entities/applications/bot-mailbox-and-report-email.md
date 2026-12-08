---
type: Application
friendly_name: Bot mailbox and report email
generated:
  by: business-analysis/1.7.0
  at: 2026-11-23T19:02:24Z
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC010 and TC012
---

# Bot Mailbox and Report Email

## Purpose

Receive downloaded municipal statement PDFs and distribute the daily Excel report to McDonald’s recipients.

## How it is used

Each correctly validated, saved invoice is emailed to the configured AP mailbox for pickup by a separate mailbox-monitoring bot. Microsoft 365 Graph API is the confirmed delivery channel for AP invoice email and the separate Finance run summary. Mailbox identities, recipients, Graph permissions/app registration, delivery acknowledgment, and bounce handling remain open. The Finance summary is distinct from invoice delivery to the AP bot.
