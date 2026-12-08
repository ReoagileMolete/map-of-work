---
friendly_name: Participants and lanes
generated:
  by: business-analysis/1.7.0
  at: 2026-11-23T20:47:40Z
sources:
  - resource: /to-be/overview.md
    title: Future-State Overview — process boundary and confirmed participants
  - resource: /to-be/personas.md
    title: Future Personas — confirmed roles and candidate roles
  - resource: /to-be/process.bpmn
    title: Future BPMN — lane and participant definitions
---

# Participants and Lanes

## Process participants

The collection workflow retains three agreed operating lanes, coordinated by the UiPath workflow and Orchestrator. The collection bot delivers each correctly downloaded invoice to the AP email address; a separate bot monitors that mailbox and picks up invoices for processing. This is an automated handoff, not manual work.

| Lane | Responsibility | Confirmation |
|---|---|---|
| Orchestration | UiPath Studio workflow; manual start for the first test; Orchestrator scheduling and coordination; account transaction coordination and run status. | Confirmed; no Maestro coordinator |
| Portals and credentials | Read each municipality URL from the portal register, retrieve login through a UiPath credential asset, perform municipality-specific login/search/download, and pause for authorised OTP entry where required. | Confirmed; detailed portal steps and OTP mechanism remain to be confirmed per municipality |
| Tracking, storage, email, and reporting | Check/update the collection register, link saved PDFs, track AP email delivery, distinguish duplicates/revisions, send Finance the collected/outstanding summary, and route technical failures to Automation Support. | Confirmed responsibilities; SharePoint list/library are proposals pending confirmation |

Municipal portals are external systems used by the portals-and-credentials lane. The collection workflow sends each correct saved invoice to the dedicated AP mailbox for the separate mailbox-monitoring bot, and sends Finance a separate collected/outstanding run summary through Microsoft 365 Graph API. Finance-mailbox invoice intake is not part of this confirmed design.

## Confirmed people and ownership

- **Rita Sewraj and Fundile Mgijima:** joint process/business owners and UAT/business validators; jointly accountable for process scope, outcomes, acceptance, portal test acceptance, and release approval.
- **Rita Sewraj:** portal/profile owner for portal access, account mappings, and portal-specific rules; Finance reporting owner for recipients and follow-up on outstanding invoices; Rental Team Lead who receives the adjacent vendor-master update request and updates the SAP vendor master.
- **FIRtech Support Desk:** automation operations owner for scheduled-run monitoring and recovery, and query-support team. It is the same team as Automation Support, which receives technical-failure notifications.
- **McDonald’s IT Team:** AP process/mailbox owner for the dedicated AP mailbox and separate mailbox-monitoring bot processing contract.
- **FIRtech:** data/register owner for the register, storage, data quality, and checkpoint integrity.
- **FIRtech and McDonald’s:** joint security/credential owners for credential governance and authorised access.
- **Rentals Team:** validates tasks requiring validation and, in the adjacent SAP process, completes the Action Center CC/GL selection when vendor-master matching fails. Its broader UAT role remains unclear.
- **Amanda Ramosepele:** SAP allocation owner for the separate handoff.
- **Authorised portal user:** enters an OTP when a municipality portal requires it; specific authorised users and the pause/resume method remain open.

## Handoffs

Within collection, the correct PDF is saved and linked to the municipality/account/billing-period register entry; that is the collection completion point. Delivery to the dedicated AP bot mailbox has its own status and may be retried from the saved file without repeating a completed delivery. Finance receives a separate post-run summary; invoice intake from a Finance mailbox is out of scope.

The SAP allocation handoff has a distinct status/reference and does not gate collection completion. Its recipient, payload fields, and delivery method remain open. Whether the three collection lanes need Maestro for their handoffs also remains open; the workflow will be built in UiPath Studio, first started manually for test, and scheduled through Orchestrator.

See the [future process overview](overview.md), [activities](activities.md), and [future BPMN map](process.bpmn).
