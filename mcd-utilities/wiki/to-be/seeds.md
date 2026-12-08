---
friendly_name: Future expansion seeds
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T10:34:24+02:00
---

# Future Expansion Seeds

The user requested extension beyond the five-portal CR057/UAT baseline. The following municipalities are future candidates and require portal-by-portal validation of URL, authentication, account search, statement period selection, download format, exceptions, and acceptance evidence.

## Eastern Cape

- Buffalo City (East London) — portal behavior described as expanding the account and selecting Download PDF for the required month.
- Nelson Mandela Bay (Gqeberha) — statement portal described as using municipal account number and PIN; powered by Compumade.

## Gauteng

- Johannesburg — e-Joburg.
- Tshwane — e-Tshwane.
- Ekurhuleni — Siyakhokha.
- Mogale City (Krugersdorp) — Online Statements.

## KwaZulu-Natal

- eThekwini (Durban) — eServices.
- uMhlathuze (Richards Bay and Empangeni) — e-uMhlathuze, described as offering current and historical statements.

## Free State

- Matjhabeng (Welkom) — Statements.
- Mohokare — Consumer Portal.

## Mpumalanga

- eMalahleni (Witbank) — municipal website statement download.

## North West

- City of Matlosana (Klerksdorp) — Matlosana Online, described as supporting latest-statement download.

## Northern Cape

- Sol Plaatje (Kimberley) — Online Accounts.

## Western Cape

- City of Cape Town — e-Services.
- George — Citizen Portal.
- Bitou (Plettenberg Bay) — Statement Portal.
- Breede Valley (Worcester) — Online Accounts.

## Limpopo

- Polokwane — online access and print-to-PDF route described.

## Additional metro note

- Mangaung (Bloemfontein) — online bill viewing and payment were described, but a direct portal download was not confirmed; electronic monthly statement delivery was described through `enquiry@mangaung.co.za`.

## Design implication

Use a municipality-specific configuration or adapter boundary rather than a single portal-specific workflow. Keep the current five-portal behavior traceable while validating the extension list and recording direct-download versus print-to-PDF versus unconfirmed routes.
