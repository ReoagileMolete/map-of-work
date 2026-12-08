---
friendly_name: Portal onboarding
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T10:18:39Z
sources:
  - resource: /to-be/overview.md
    title: Future-State Overview — proposed lifecycle and principles
  - resource: /queries/open-questions.md
    title: Open Questions — client portal master-list action
  - resource: /process-knowledge.md
    title: Process knowledge — TO-BE portal onboarding patterns
---

# Portal Onboarding

## Client master-list dependency

The client will provide the approved portal master list. Until a record is complete and approved, the municipality remains `Pending client input` and cannot be enabled for UAT or production.

Required profile fields are:

- municipality key, display name, province, and portal/product name;
- official test, UAT, and production URLs;
- municipality, portal, business, and technical owner contacts;
- McDonald’s site and account mapping;
- Account Number, Business Partner, secondary account field, or other search identifiers;
- authentication method and secure credential/asset reference;
- statement-period inputs and supported historical periods;
- direct-download, print-to-PDF, or other approved download mode;
- browser, network, proxy, VPN, certificate, and whitelist dependencies;
- timeout, retry, backoff, continuation, and escalation policy;
- approved file location and retention rule;
- test account, current-period data, historical-period data where supported, and negative-test data;
- enablement status, release priority, configuration version, and approval history.

## Onboarding lifecycle

### 1. Intake and completeness

Record the client master-list reference and check that all mandatory fields are present. Missing values create a configuration exception and do not enter portal execution.

### 2. Secure access readiness

Register only a reference to the approved credential asset. Confirm access using approved test credentials or a controlled manual prerequisite. Never place passwords, PINs, tokens, or MFA secrets in the profile, source code, logs, reports, or email.

### 3. Technical validation

Confirm URL reachability, supported browser/runtime, network dependencies, login behavior, account-search fields, statement-period behavior, download mode, file destination, and portal-specific failure handling.

### 4. Functional validation

Use approved test accounts to validate correct-account selection, account/site matching, current-period retrieval, historical-period retrieval where supported, statement availability, file validation, database logging, mailbox delivery, and report reconciliation.

### 5. Negative and recovery validation

Exercise unavailable statements, invalid mappings, ambiguous matches, invalid credentials, timeouts, portal unavailability, wrong-period files, duplicate reruns, storage failure, database failure, and notification failure where safely testable.

### 6. Approval and enablement

Capture business, technical, security, and UAT sign-off. Enable the profile only after mandatory tests pass and the configuration version, approver, effective time, and rollback state are recorded.

## Profile lifecycle states

- **Pending client input:** master-list values are incomplete.
- **Draft:** profile is being prepared but cannot run.
- **Validation:** access and technical checks are in progress.
- **UAT:** functional and exception tests are in progress.
- **Enabled:** approved for the configured environment.
- **Suspended:** temporarily prevented from processing because of access, portal, security, or data-quality risk.
- **Retired:** no longer processed; history remains available for audit.

## Ownership model

The client master list must identify the municipality/portal owner and McDonald’s process owner. The future operating model also requires a technical owner for adapters and configuration, a credential owner, a UAT approver, an operations owner for monitoring and exceptions, and a change approver for enablement.
