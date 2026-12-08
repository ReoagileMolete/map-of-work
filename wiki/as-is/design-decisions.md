---
friendly_name: Future design decisions
generated:
  by: business-analysis/1.7.0
  at: 2026-11-23T19:02:24Z
sources:
  - resource: /queries/open-questions.md
    title: Open Questions — client-owned master-list action and unresolved controls
  - resource: /to-be/overview.md
    title: Future-State Overview — route-neutral design status
  - resource: /to-be/portal-onboarding.md
    title: Portal Onboarding — profile lifecycle and enablement gate
---

# Future Design Decisions

| Decision | Current position | Owner / status |
|---|---|---|
| Client portal master list | Client will provide URLs, environments, owners, account mappings, authentication/search rules, period rules, download modes, test data, and enablement status. | Reoagile Molete/client — open |
| Solution design route | RPA Process is the primary product for the collection bot; the approved BPMN model remains the business-process reference. The separate AP mailbox-monitoring bot and SAP processing remain outside this design. | User confirmed 2026-11-23 |
| Register, file store, and email access | Production register: SQL Server; invoice PDFs: restricted SharePoint document library; AP delivery and Finance summary: Microsoft 365 Graph API. Exact SQL instance/schema, SharePoint site/library, mailboxes/recipients, and Graph permissions remain open. | User confirmed 2026-11-23; deployment details open |
| BPMN versus Case route | BPMN remains the confirmed future-process modeling format; the RPA SDD does not make Maestro the primary product. | User confirmed BPMN model 2026-11-20; RPA Process SDD route confirmed 2026-11-23 |
| Cape Town search contract | Signed CR identifies Business Partner, linked Account Number, From Date, and To Date; UAT says Account Number only. | Client process owner — open |
| Johannesburg secondary account field | Signed CR review comment indicates `account_number_two` may be required. | Client process owner — open |
| Logical statement identity | Proposed portal + account + period + statement type/version; client uniqueness and version rules required. | Technical/process owners — open |
| Result storage | Confirm whether `StatementSummary` is extended or a separate transaction-results structure is used for all terminal statuses. | Technical owner — open |
| Retry and continuation | Approve transient-error classes, attempts, backoff, circuit breaker, and whether a failed municipality blocks or skips the remainder. | Operations/technical owners — open |
| Download mode | Confirm direct PDF, approved print-to-PDF, or another approved route per portal. | Client/technical owners — open |
| Mangaung | Keep disabled until direct download or a separately approved enquiry-based route is defined. | Business owner — blocked |
| Performance targets | Approve production volume, peak, completion deadline, report deadline, failure rate, and exception-age targets. | Process owner — open |
| Security and retention | Confirm classification, access groups, credential rotation, retention, evidence handling, and approved recipients. | Security/data owner — open |

## Decision rule

Do not convert a proposed design pattern into a municipality-specific fact without client evidence or approval. Once the portal master list is received, update the affected profiles, requirements, UAT rows, and route-specific design pages in one controlled refinement.
