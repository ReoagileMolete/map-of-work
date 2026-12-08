---
friendly_name: Future business rules
generated:
  by: business-analysis/1.7.0
  at: 2026-11-23T20:47:40Z
sources:
  - resource: /to-be/transformation-decisions.md
    title: Target Changes — user-confirmed release, retry, and checkpoint rules
  - resource: /to-be/process.bpmn
    title: Future BPMN — decision gateways and routes
  - resource: /to-be/allocation-handoff.md
    title: Adjacent Allocation Handoff — out-of-scope SAP rules
---

# Future Business Rules

| Rule | Enforcement point | Evidence / status |
|---|---|---|
| The nightly run checks five live portals and 14 CR057 additions; the 14 additions are enabled together only after full-group UAT. | Enabled portal selection | User-confirmed; group UAT evidence/sign-off reference remains to be supplied. |
| A portal login/search failure or invoice-retrieval failure is retried once. | Login/search and retrieval failure gateways | User-confirmed; retry delay and timeouts remain open. |
| After the single retry fails, record the portal and reason, notify Operations/Support, retain the prior portal checkpoint, and continue. | Persistent-failure route | User-confirmed; notification channel, recipients, and reason-field detail remain open. |
| If no new invoice exists after the portal checkpoint, record no new invoice, keep the checkpoint unchanged, and continue. | New-invoice gateway | User-confirmed. |
| A new invoice is saved and linked, then emailed to the dedicated AP mailbox for the separate mailbox-monitoring bot; record delivery separately and do not repeat a sent delivery. AP processing and the SAP allocation handoff do not gate portal checkpoint advancement. | Save, delivery, and checkpoint routes | User-confirmed boundary; mailbox identity and receipt contract remain open. |
| If database or daily-report work fails, record the failure, continue where possible, and finish the run partial. Database unavailability uses the run-log fallback and retains the affected checkpoint. | Database/report failure routes and run outcome | User-confirmed; run-log location/availability and report contract remain open. |
| In the adjacent SAP process, a vendor-master CC/GL mismatch raises a business exception today; future manual CC/GL selection is a Rentals Action Center task, followed by a Rental Team Lead email for a vendor-master update. | Adjacent allocation process only | User-confirmed adjacent workflow; excluded from the nightly map except for invoice handoff. |

No unconfirmed portal-specific access, data-quality, duplicate, retention, or notification policy is encoded as a rule. See [gateway routes](gateways-and-routes.md) and [open questions](../queries/open-questions.md).