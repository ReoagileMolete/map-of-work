---
type: Application
friendly_name: Municipal customer portals
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T10:34:24+02:00
sources:
  - resource: /raw/cr057-uat-statement-downloads.pdf
    title: User Acceptance Testing — TC003 to TC008
---

# Municipal Customer Portals

## Purpose

Provide account search, statement availability, and statement download for configured McDonald’s municipal accounts.

## Current documented members

City of Johannesburg, City of Cape Town, City of Tshwane, Ekurhuleni, and eThekwini.

## Current interaction

The process logs into each portal with configured credentials, searches for the account, validates available statements, and downloads the selected current or prior month. Johannesburg uses Account Number and PIN; the other four documented portals use Account Number only.
