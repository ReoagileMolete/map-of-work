---
friendly_name: Compliance controls
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T09:47:14Z
sources:
  - resource: /as-is/compliance.md
    title: Current Compliance and Audit Constraints — logging and reporting baseline
  - resource: /to-be/portal-onboarding.md
    title: Portal Onboarding — secure access and approval lifecycle
  - resource: /to-be/controls-and-reconciliation.md
    title: Controls and Reconciliation — evidence and access controls
---

# Compliance Controls

## Security and access

Use least-privilege access for municipal portals, secure credential storage, database, governed file storage, mailbox, Orchestrator, and monitoring. Separate development, test, UAT, and production identities and resources.

Credentials, PINs, tokens, and MFA material must be referenced through approved secure assets and must not be placed in source code, ordinary configuration, logs, screenshots, reports, or email.

## Data protection

Municipal statements and account identifiers are sensitive business information. Restrict access to downloaded files, evidence, reports, and diagnostic material. Mask account identifiers and all secrets in operational output according to client policy.

The client must confirm classification, retention period, approved storage location, access groups, archival process, and disposal requirements before production enablement.

## Audit evidence

Retain configuration version, approval history, run ID, transaction ID, outcome, reason code, timestamps, file reference, notification result, reconciliation result, exception decision, manual override, forced rerun, and production enablement history.

## Segregation of duties

Where required by client policy, separate the roles responsible for maintaining portal configuration, owning credentials, approving UAT, enabling production, monitoring operations, and closing exceptions.

## Security events and exceptions

Access failure, credential expiry, account lockout, MFA/CAPTCHA, unexpected portal behavior, unauthorized configuration change, suspected duplicate, data mismatch, or evidence-access issue must create a controlled exception and be routed to the appropriate owner.

## Open client controls

Retention, privacy classification, access groups, evidence handling, approved recipients, credential rotation, and named control owners remain client-owned open items until confirmed.
