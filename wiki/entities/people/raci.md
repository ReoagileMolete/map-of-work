---
type: RACI
friendly_name: People and RACI
generated:
  by: business-analysis/1.7.0
  at: 2026-11-23T20:47:40Z
sources:
  - resource: /to-be/personas.md
    title: Future Personas — confirmed responsibilities and unassigned roles
  - resource: /to-be/participants-and-lanes.md
    title: Participants and Lanes — confirmed collection, AP mailbox, Finance, and SAP handoffs
  - resource: /to-be/activities.md
    title: Future Activities — owners and separate automated handoffs
  - resource: /as-is/overview.md
    title: Current Process Overview — current nightly process and adjacent SAP/AP boundary
---

# People and RACI

## Confirmed actor catalogue

| Actor | Responsibility and status |
|---|---|
| Rita Sewraj and Fundile Mgijima | Joint process/business owners and UAT/business validators; jointly own scope, outcomes, acceptance, portal test acceptance, and release approval. |
| Rita Sewraj | Portal/profile owner for access, account mappings, and portal-specific rules; also Finance reporting owner for recipients and outstanding-invoice follow-up. |
| FIRtech Support Desk | Automation operations owner; monitors scheduled runs, coordinates recovery, and assists with queries. It is the same team as Automation Support. |
| McDonald’s IT Team | AP process/mailbox owner for the AP mailbox and the separate mailbox-monitoring bot contract; mailbox identity and detailed processing/receipt contract remain open. |
| FIRtech | Data/register owner for the register, storage, data quality, and checkpoint integrity. |
| FIRtech and McDonald’s | Joint security/credential owners for credential governance and authorised access. |
| Amanda Ramosepele | SAP allocation owner for the separate downstream handoff. |
| Rentals Team | Validates tasks requiring validation, including the adjacent Action Center selection of CC/GL when vendor-master matching fails. Broader UAT responsibility beyond this validation is unclear. |
| UiPath collection workflow and Orchestrator | Coordinates collection and scheduled execution; the first test starts manually from Studio. |
| Municipal portals | External source systems for municipal invoice search and retrieval. |
| Authorised portal user | Enters OTP when required; named authorised users and the pause/resume contract remain open. |
| Tracking, storage, email, and reporting services | Support the register, saved-file references, delivery status, run summary, and technical notifications; specific products and operational details remain open. |
| AP mailbox-monitoring bot | Separate downstream bot monitors the AP mailbox and picks up invoices; detailed processing and receipt contract remain open. |
| Finance recipients | Receive the collected/outstanding summary after each run; the named recipient list remains open. |
| SAP allocation process | Separate downstream process; its technical interface and handoff details remain open. |

## RACI for confirmed process activities

Accountability below reflects the user-provided assignments. Each requested ownership role has an owner; unresolved operational details are listed separately.

### Coordinate and execute the collection run
**Responsible:** UiPath collection workflow and Orchestrator.
**Accountable:** Rita Sewraj and Fundile Mgijima (joint process/business owners).
**Consulted:** FIRtech Support Desk; Rentals Team.
**Informed:** Finance.

### Access portals and maintain portal profiles
**Responsible:** UiPath collection workflow for portal interaction; Rita Sewraj for access, account mappings, and portal-specific rules.
**Accountable:** Rita Sewraj (portal/profile owner).
**Consulted:** FIRtech and McDonald’s security/credential owners; authorised portal users for OTP entry when required.
**Informed:** FIRtech Support Desk.

### Validate, save, and register an invoice
**Responsible:** UiPath collection workflow.
**Accountable:** FIRtech (data/register owner) for register, storage, data quality, and checkpoint integrity.
**Consulted:** Rita Sewraj and Fundile Mgijima for process acceptance; FIRtech Support Desk.
**Informed:** Finance reporting owner; AP process/mailbox owner when a valid invoice is ready for delivery.

### Send the invoice to AP and support mailbox intake
**Responsible:** UiPath collection workflow sends; the separate AP mailbox-monitoring bot monitors and picks up.
**Accountable:** McDonald’s IT Team (AP process/mailbox owner).
**Consulted:** FIRtech for register and delivery tracking; Rita Sewraj and Fundile Mgijima for process acceptance.
**Informed:** FIRtech Support Desk; Finance as required by the process.
**Note:** Exact mailbox identity, message/attachment contract, acknowledgement, and failed-delivery handling remain open.

### Send the collected/outstanding run summary
**Responsible:** UiPath collection workflow and reporting service.
**Accountable:** Rita Sewraj (Finance reporting owner).
**Consulted:** Finance.
**Informed:** Finance recipients; named recipient list remains open.

### Monitor scheduled runs and coordinate recovery
**Responsible:** FIRtech Support Desk.
**Accountable:** FIRtech Support Desk (automation operations owner).
**Consulted:** Rita Sewraj for portal/profile issues; FIRtech and McDonald’s security/credential owners; FIRtech data/register owner as applicable.
**Informed:** Rita Sewraj, Fundile Mgijima, and relevant process stakeholders under the still-open alerting contract.

### Govern credentials and authorised access
**Responsible:** FIRtech and McDonald’s security/credential owners.
**Accountable:** FIRtech and McDonald’s jointly.
**Consulted:** Rita Sewraj (portal/profile owner); FIRtech Support Desk; named authorised portal users.
**Informed:** Process/business owners according to the access-governance policy.
**Note:** Individual security contacts, approved credential source, and authorised OTP users remain to be identified.

### Complete the separate SAP allocation handoff
**Responsible:** SAP allocation process; Rentals Team selects CC/GL in the adjacent Action Center task if vendor-master matching fails; Rita Sewraj as Rental Team Lead receives the request and updates the SAP vendor master.
**Accountable:** Amanda Ramosepele (SAP allocation owner).
**Consulted:** Rita Sewraj; Rentals Team.
**Informed:** UiPath collection workflow; SAP delay or failure does not delay collection completion.

### Validate UAT and approve readiness
**Responsible:** Rita Sewraj and Fundile Mgijima (UAT/business validators); Rentals Team validates tasks requiring validation.
**Accountable:** Rita Sewraj and Fundile Mgijima jointly.
**Consulted:** FIRtech Support Desk; Rentals Team.
**Informed:** Relevant process stakeholders; release notification details remain open.
**Note:** The broader UAT role beyond Rentals’ validation work remains to be confirmed.

## Open operational details

- Named report recipients and agreed reporting/cut-off details.
- Exact AP mailbox identity, message/attachment and receipt contract, and failed-delivery handling.
- Named authorised portal users for OTP and portal-authentication handoff details.
- Alert recipients, support channel, and escalation/notification contract.
- Technical interfaces for the database, storage, email, and SAP handoff.
- Broader UAT responsibilities beyond the Rentals Team’s task validation.
