---
friendly_name: Exception and recovery
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T09:47:14Z
sources:
  - resource: /to-be/overview.md
    title: Future-State Overview — exception and recovery principle
  - resource: /to-be/portal-adapter-architecture.md
    title: Portal Adapter Architecture — typed adapter responses
  - resource: /as-is/exception-handling.md
    title: Current Exception Handling — baseline exception families
---

# Exception and Recovery

## Exception classification

The future design separates business no-result from technical failure:

- configuration or onboarding failure;
- credential-store, invalid-credential, MFA, CAPTCHA, or access failure;
- portal timeout, network, proxy, VPN, certificate, rate-limit, or session failure;
- adapter, selector, layout, or API-behavior change;
- account not found, duplicate, or ambiguous account result;
- statement period invalid, unavailable, or mismatched;
- download, HTML/error-page, zero-byte, corrupt, protected, or wrong-account file;
- storage, disk-space, or file-write failure;
- database connection, query, insert, or partial-commit failure;
- mailbox, attachment, bounce, or recipient failure; and
- report generation or reconciliation failure.

Each category receives a controlled reason code and records the detection point, transaction ID, portal/configuration version, retryability, evidence reference, owner, and next action.

## Retry policy

Only transient failures should be retried automatically. The client and technical owner must approve maximum attempts, backoff, timeout, concurrency, and circuit-breaker settings per portal profile.

Invalid credentials, missing configuration, account-not-found, unavailable statements, policy blocks, suspected duplicates, and wrong-period results must not be blindly retried.

## Recovery behavior

- A failed account must not discard successful transactions from the same run.
- A rerun targets only eligible pending or failed transactions under the approved policy.
- A mailbox failure is tracked separately from retrieval success and may replay the notification step without re-downloading the statement.
- A report failure blocks distribution of an unreconciled report but does not erase transaction results.
- Repeated portal failures route the municipality to a support or human-review queue with the relevant evidence.
- Portal behavior changes suspend only the affected profile unless the technical owner declares a wider shared-component risk.

## Human-required exceptions

Human intervention may be required for MFA/CAPTCHA, expired credentials, ambiguous accounts, changed layouts, unverified PDF content, manual print-to-PDF, or client approval decisions. Human actions must be recorded with actor, timestamp, decision, reason, and any replacement or reprocessing reference.

## Open client decisions

The client master list is still required for exact portal-specific error behavior, owners, authentication rules, account mappings, period rules, download modes, and approved recovery contacts. These values remain open and are not inferred here.
