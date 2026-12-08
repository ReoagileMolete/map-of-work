---
friendly_name: Allocation handoff
generated:
  by: business-analysis/1.7.0
  at: 2026-12-01T14:04:38Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-23T10:46:31Z
---

# Adjacent SAP Capture and Allocation Handoff

## Boundary

Municipal portal processing checks for new invoices each day and downloads them. The SAP invoice-capture and cost-centre/GL allocation flow is adjacent to that nightly process, not part of its detailed map. In the future collection design, a correct saved invoice is emailed to the dedicated AP mailbox and that delivery is tracked separately; a separate bot monitors the mailbox and picks the invoice up for processing. The collection result and portal checkpoint do not wait for mailbox pickup or SAP allocation.

The nightly map shows the AP email delivery and a separate handoff to SAP, but does not detail the mailbox-monitoring bot's downstream processing, SAP vendor-master lookup, the Action Center task, the manual coding decision, or the vendor-master maintenance action.

## Current adjacent behavior

The current allocation looks up the cost centre (CC) and general ledger (GL) account in the SAP vendor master. When a match is not found, a business exception is raised. AP email is sent only after a person manually enters the CC and GL allocation. This allocation and AP-email behavior is independent of the nightly bot's daily check for new invoices.

## Future adjacent behavior

1. The downloaded invoice is handed off to the adjacent SAP-capture process.
2. If the SAP vendor-master lookup cannot match a CC/GL allocation, create an Action Center task for a Rentals team user to select the CC and GL.
3. After the user submits the task, send an email to the Rental Team Lead asking them to update the SAP vendor master accordingly.
4. The email includes the vendor number, selected cost centre, and municipal account number.

The user confirmed that this adjacent allocation workflow does not gate nightly checkpoint advancement or the portal process's completion.

## Confirmed participants

- **Rentals team:** validates tasks that require validation and selects the CC/GL in the Action Center task for this unmatched-allocation scenario.
- **Rental Team Lead:** receives the post-submission email and updates the SAP vendor master.
- **FIRtech support desk:** assists with queries.

## Open details

- Exact Action Center task fields, validation rules, and task failure handling are not yet specified.
- The exact email wording, recipient address, and delivery-failure behavior are not specified.
- The adjacent process does not yet define evidence that confirms the SAP vendor-master update was completed.
