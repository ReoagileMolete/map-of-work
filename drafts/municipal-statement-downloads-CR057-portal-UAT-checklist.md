# CR057 — Portal-by-Portal UAT Checklist

**Customer:** McDonald’s South Africa  
**Change:** Extend municipal statement downloads beyond the five CR057/UAT baseline portals  
**Related document:** `municipal-statement-downloads-CR057-change-request.md`  
**Document status:** Draft for UAT planning; URLs/access descriptions received, remaining portal profile details required  
**Prepared:** 20 November 2026  

## 1. How to use this checklist

Complete one portal profile and one test-result block for every portal before production enablement. A portal is **Passed** only when all mandatory tests pass, all evidence is attached or referenced, and the business and technical owners sign off. A portal with an unconfirmed route, missing credentials, missing test account, unresolved security issue, or failed mandatory test is **Blocked**, not Passed.

Use the same transaction data across the applicable tests where possible:

- Municipality
- McDonald’s site
- Account Number
- PIN or other authentication factor, where required
- Current statement period
- Prior statement period, where supported
- Test run ID
- Expected download mode: direct PDF, approved print-to-PDF, or other approved route

Do not bypass MFA, CAPTCHA, access restrictions, or portal security controls. Record a manual prerequisite or mark the portal blocked where those controls prevent approved automation.

## 2. Release gates

**Client input received — partial inventory:** Reoagile Molete supplied portal URLs and high-level statement-access descriptions for all 19 configured portals; these are recorded in `wiki/as-is/portal-inventory.md`. The remaining approved master-list details—owners, account/site mappings, authentication and search rules, secure credential references, test accounts, environments, and enablement status—are still required. Portal-specific UAT for new candidates and production enablement remain pending until each profile is complete and approved.

| Gate | Required evidence | Owner | Status |
|---|---|---|---|
| Scope approved | Municipality is approved for this release and its route is confirmed | Business owner | Pending |
| Portal profile complete | URL, environment, owner, authentication, account-search rule, period rule, download mode, timeout, retry, and enabled status recorded | Technical owner | Pending |
| Test data ready | Approved test account, current period, prior period where applicable, and negative-test data available | Process owner | Pending |
| Security ready | Credential storage, access approvals, masking, file location, retention, and recipient controls approved | Security/technical owner | Pending |
| UAT passed | All mandatory portal and common-process tests passed with evidence | UAT lead | Pending |
| Production approved | Business and technical sign-off recorded; configuration enablement authorised | Change approver | Pending |

## 3. Portal profile — complete once per municipality

The user has supplied URLs and high-level statement-access descriptions for all 19 configured portals; see `wiki/as-is/portal-inventory.md`. Complete each profile with the remaining approved values: environment, portal and process owners, site/account mapping, authentication and search rules, secure credential reference, test accounts, exact retrieval steps, and enablement approval. A portal profile remains `Pending client input` until these required details and test evidence are complete; do not enable a new portal for production while it is incomplete.

**Client master-list reference:**  
**Municipality:**  
**Province:**  
**Portal/product name:**  
**Portal URL:**  
**Environment:** Test / UAT / Production  
**Portal owner/contact:**  
**McDonald’s process owner:**  
**Authentication method:** Account Number / Account Number + PIN / SSO / MFA / Other  
**Account-search rule:** Client-provided and approved per municipality  
**Statement-period behavior:** Client-provided: Current / Historical / Both / Unconfirmed  
**Download mode:** Direct PDF / Approved print-to-PDF / Other / Unconfirmed  
**Browser/runtime dependency:**  
**Network, proxy, VPN, or whitelist dependency:**  
**Credential reference:** Secure asset name only; never record the secret  
**Approved file location:**  
**Retention requirement:**  
**Retry and timeout profile:**  
**Enabled for release:** Yes / No  
**Blocking gaps:**  

Required client input before UAT: approved URL, owner/contact, site/account mapping, authentication/search rule, test credentials or secure asset reference, statement-period rule, download mode, and enablement status.

## 4. Common test catalogue

| Test ID | Test | Expected result | Mandatory |
|---|---|---|---|
| UAT-C01 | Launch and environment validation | Process starts without exception; correct environment and configuration are loaded | Yes |
| UAT-C02 | Credential retrieval and login | Credentials are retrieved securely; login succeeds without secrets in logs | Yes |
| UAT-C03 | Account search | Correct account is found using the configured municipality-specific search rule | Yes |
| UAT-C04 | Account and site validation | Incorrect or ambiguous account is rejected and not downloaded | Yes |
| UAT-C05 | Current-month statement | Correct current-month statement is selected and downloaded | Yes |
| UAT-C06 | Prior-month statement | Correct prior-month statement is selected where supported; unsupported periods are reported clearly | Conditional |
| UAT-C07 | Downloaded-file validation | File exists, is non-zero, readable as a PDF, and matches municipality/account/period evidence where available | Yes |
| UAT-C08 | Download logging | `StatementSummary` or approved target contains the correct result, municipality, account, period, file reference, run ID, count, and timestamp | Yes |
| UAT-C09 | Statement email | Correct PDF is delivered to the bot mailbox with identifying metadata | Yes |
| UAT-C10 | Statement unavailable | Account is marked not downloaded with a clear reason; no false success is recorded | Yes |
| UAT-C11 | Portal or login failure | Failure is classified, retried according to configuration, and isolated or escalated according to the approved rule | Yes |
| UAT-C12 | Rerun and duplicate prevention | Rerun does not create an unauthorised duplicate record or duplicate delivery | Yes |
| UAT-C13 | Partial-run handling | Failure of this portal produces an explicit municipality outcome and does not hide outcomes for other portals | Yes |
| UAT-C14 | Daily report reconciliation | Report totals reconcile to input accounts, database results, files, and email outcomes | Yes |
| UAT-C15 | Security and logging review | PINs, passwords, tokens, and full sensitive statement content are not exposed | Yes |
| UAT-C16 | Configuration rollback | Portal can be disabled by configuration without affecting unrelated portals | Yes |

## 5. Current CR057/UAT regression matrix

The following five portals are the regression baseline from the signed CR057/UAT evidence. Existing behavior must pass before expansion portals are enabled.

| Portal | Search rule | Required baseline tests | Result |
|---|---|---|---|
| City of Johannesburg | Client to confirm Account Number + PIN and whether `account_number_two` is required | UAT-C01 to UAT-C16 plus Johannesburg search-contract resolution test | Pending client master list |
| City of Cape Town | Client to confirm Business Partner + linked Account Number + From Date + To Date versus the UAT Account Number-only rule | UAT-C01 to UAT-C16 plus Cape Town search-contract resolution test | Pending client master list |
| City of Tshwane | Account Number | UAT-C01 to UAT-C16 | Pending |
| Ekurhuleni | Account Number | UAT-C01 to UAT-C16 | Pending |
| eThekwini | Account Number | UAT-C01 to UAT-C16 | Pending |

### Regression crosswalk to signed UAT

| Existing UAT case | Covered by | Expected evidence |
|---|---|---|
| TC001 Process launch validation | UAT-C01 | Successful launch result |
| TC002 Database connection validation | UAT-C01 and UAT-C08 | Connection and write evidence |
| TC003 Municipality processing validation | UAT-C13 and UAT-C14 | Sequential/partial-run result and reconciliation |
| TC004 Municipality portal login validation | UAT-C02 | Login result and secure logging review |
| TC005 Current-month statement download | UAT-C05 and UAT-C07 | Correct PDF and validation evidence |
| TC006 Previous-month statement download | UAT-C06 and UAT-C07 | Correct prior-period PDF or supported-period result |
| TC007 Account search validation | UAT-C03 and UAT-C04 | Correct and negative account-search results |
| TC008 Statement availability validation | UAT-C10 | Not-downloaded result and reason |
| TC009 Download logging validation | UAT-C08 | Database record and reconciliation |
| TC010 Email delivery validation | UAT-C09 | Bot-mailbox message and attachment |
| TC011 Daily report generation | UAT-C14 | Reconciled Excel report |
| TC012 Daily report distribution | UAT-C14 | Report email and recipient evidence |

## 6. Expansion portal checklist

The approved inventory contains 19 portals: five existing production-live portals and 14 additional municipalities to automate under CR057. The current process covers the five live portals; the 14 expansion portals are not current-process behavior. Complete the profile in Section 3 and record UAT-C01 to UAT-C16 for each expansion portal before production enablement. URLs and access descriptions below are transcribed from the user's inventory and are not independent validation of portal behavior.

| Portal and URL | User-provided access | Required route validation | Production status |
|---|---|---|---|
| Bitou Local Municipality — https://bitou.cabedocs.com/ | Download statement | Confirm portal behavior and UAT evidence | Not confirmed live |
| Breede Valley Local Municipality — https://breedevalley.cabedocs.com/ | Download statement | Confirm portal behavior and UAT evidence | Not confirmed live |
| Buffalo City Metropolitan Municipality — https://buffalocity.cabedocs.com/ | Download statement | Confirm portal behavior and UAT evidence | Not confirmed live |
| City of Matlosana Local Municipality — https://www.matlosana.online/ | Download statement | Confirm portal behavior and UAT evidence | Not confirmed live |
| eMalahleni Local Municipality (Mpumalanga) — https://mymunicipality-emalahleni.emunsoft.co.za/auth/login | Download statement | Confirm portal behavior and UAT evidence | Not confirmed live |
| George Local Municipality — https://citizenportal.co.za/ | Download statement | Confirm portal behavior and UAT evidence | Not confirmed live |
| Matjhabeng Local Municipality — https://matjhabeng.cabedocs.com/ | Download statement | Confirm portal behavior and UAT evidence | Not confirmed live |
| Mogale City Local Municipality — https://mymunicipality-gt481.emunsoft.co.za/auth/login | Download statement | Confirm portal behavior and UAT evidence | Not confirmed live |
| Mohokare Local Municipality — https://consumerportal.co.za/ | Download statement | Confirm portal behavior and UAT evidence | Not confirmed live |
| Nelson Mandela Bay Metropolitan Municipality — https://eservices.nelsonmandelabay.gov.za/NMBM_E-Service/statements/statements | Download statement | Confirm portal behavior and UAT evidence | Not confirmed live |
| Sol Plaatje Local Municipality — https://www.solplaatje.online/ | Download statement | Confirm portal behavior and UAT evidence | Not confirmed live |
| uMhlathuze Local Municipality — https://www.e-umhlathuze.co.za/euMhlathuze/ | Download statement | Confirm portal behavior and UAT evidence | Not confirmed live |
| Polokwane Local Municipality — https://polokwane.cabedocs.com/ | View and print / Save as PDF | Validate print-to-PDF path and evidence | Not confirmed live |
| Setsoto Local Municipality — https://mymunicipality-fs191.emunsoft.co.za/ | View current and historical statements; direct download unconfirmed | Confirm permitted retrieval route | Not confirmed live |

## 7. Per-portal result block

Copy this block once per portal.

### [Municipality] — [Portal]

**UAT date:**  
**Tester:**  
**Build/package version:**  
**Configuration version:**  
**Run ID(s):**  
**Test account/site:**  
**Statement period(s):**  
**Download mode:**  
**Overall status:** Pass / Fail / Blocked  

| Test ID | Result | Evidence, defect, and retest notes | Owner |
|---|---|---|---|
| UAT-C01 | Pending |  |  |
| UAT-C02 | Pending |  |  |
| UAT-C03 | Pending |  |  |
| UAT-C04 | Pending |  |  |
| UAT-C05 | Pending |  |  |
| UAT-C06 | N/A / Pending |  |  |
| UAT-C07 | Pending |  |  |
| UAT-C08 | Pending |  |  |
| UAT-C09 | Pending |  |  |
| UAT-C10 | Pending |  |  |
| UAT-C11 | Pending |  |  |
| UAT-C12 | Pending |  |  |
| UAT-C13 | Pending |  |  |
| UAT-C14 | Pending |  |  |
| UAT-C15 | Pending |  |  |
| UAT-C16 | Pending |  |  |

**Business owner decision:**  
**Technical owner decision:**  
**Production enablement decision:**  
**Open actions:**  

## 8. Evidence checklist

For every portal marked Passed, retain or reference:

- Approved portal profile and configuration version.
- Test account and statement-period input, without exposing secrets.
- Login result and secure-log review.
- Account-search result and account/site validation.
- Current-month PDF, where supported.
- Prior-month PDF, where supported.
- Print-to-PDF evidence, where applicable.
- File validation result.
- Database record and reconciliation result.
- Bot-mailbox message and attachment evidence.
- Daily report row and total reconciliation.
- Negative-test result for unavailable statement or account.
- Portal/login failure result.
- Rerun/idempotency result.
- Security review and owner sign-off.

## 9. Final release decision

The release may proceed only when:

- All five current CR057/UAT portals pass regression.
- Every expansion portal marked Enabled passes its mandatory tests.
- Each portal has an approved route and completed profile.
- No critical security, credential, data-integrity, duplicate, or reconciliation defect remains open.
- UAT and release scope match the five existing portals plus the 14 expansion municipalities in the approved 19-portal inventory; other municipalities require separate scope approval.
- The change approver signs the release decision.

**Release decision:** Approved / Approved with conditions / Rejected  
**Conditions:**  
**Business approver:**  
**Technical approver:**  
**Date:**  
