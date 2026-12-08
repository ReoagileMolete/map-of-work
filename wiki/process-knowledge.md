---
friendly_name: Process knowledge
generated:
  by: business-analysis/1.7.0
  at: 2026-11-23T14:30:50Z
---

# Process Knowledge Checkpoints

## Phase: AS-IS

**Focus:** Municipal utilities account statement download for McDonald’s South Africa, using public municipal customer portals, account search, statement-period selection, download, persistence, notification, and reporting.

**Result:** matched

**Matched process:** Meter-to-Cash (M2C) — End-to-End Overview

**Usefulness:** Useful as a portal/document-delivery checklist for authentication, account and statement validation, delivery outcomes, exception handling, audit evidence, and fallback handling. It does not establish South African municipality names, portal behavior, or the live configuration.

## Phase: TO-BE

**Focus:** Client-independent future-state design for adding municipality portals through versioned configuration or bounded portal adapters, with normalized transaction outcomes, secure credential handling, retries, reconciliation, exception routing, KPIs, and UAT readiness.

**Result:** matched

**Matched process:** Meter-to-Cash (M2C) — End-to-End Overview

**Usefulness:** Provides reusable design patterns for portal onboarding, document delivery, transaction-level state, idempotency, exception handling, control totals, monitoring, and human escalation. Municipality-specific URLs, owners, accounts, authentication/search fields, statement-period rules, download modes, and enablement status remain client-owned open items.

## Phase: AS-IS follow-up

**Focus:** Current portal failure behavior when login or invoice retrieval fails during the 22:00 run across 19 configured portals; retries, reason recording, and continuation.

**Result:** no match

**Matched process:** None

**Usefulness:** No matching reference was returned for this specific failure policy; continue from the user-confirmed retry, failure logging, and next-portal continuation behavior.

## Phase: TO-BE follow-up — 14-portal expansion

**Focus:** BPMN design for onboarding and operating the 14 additional municipal portals under CR057, keeping the five current production portals as the existing baseline; include configuration, adapters, access/UAT/release gates, nightly retrieval, exceptions, checkpointing, reporting, and operational handoffs.

**Result:** matched

**Matched processes:** Invoice Processing & Exception Resolution; Procure-to-Pay (P2P / S2P) — End-to-End Overview

**Usefulness:** Provides candidate onboarding stages, operational tasks, approval gates, retries, normalized outcomes, audit/control handoffs, and operational readiness patterns. These are design options, not confirmed portal-specific facts; preserve the user’s current-vs-new scope boundary and carry unresolved details as open items.

## Phase: TO-BE — BPMN completeness check

**Focus:** Nightly municipal statement retrieval with 19 portals, including 14 new portals enabled together after full-group UAT; confirmed retry-and-continue behavior, Operations/Support notification, and per-portal checkpoint handling.

**Result:** matched

**Matched processes:** Invoice Processing & Exception Resolution; Procure-to-Pay (P2P / S2P) — End-to-End Overview

**Usefulness:** Supplies completeness prompts for portal-level and run-level outcomes, rework and fallback paths, handoffs, timers, and audit evidence. Suggestions such as database/email retry policy, manual fallback, retry timing, operational ownership, and retention remain unconfirmed and must not be represented as facts.

## Phase: TO-BE — handoff and exception gap check

**Focus:** Missing handoffs, activity gaps, unresolved outcomes, waits, and exception routes for the nightly portal process.

**Result:** matched

**Matched processes:** Invoice Processing & Exception Resolution; Procure-to-Pay (P2P / S2P) — End-to-End Overview

**Usefulness:** Highlights completeness checks for portal response validation, persistence, reporting, reconciliation, run-level outcomes, notification detail, and downstream failure paths. These remain suggestions unless supported by the current-process baseline or confirmed by the user.

## Phase: TO-BE — pre-model completeness check

**Focus:** Final check for missing activities, outcomes, rework, exception paths, waits, handoffs, audit evidence, and fallback routes before drafting the nightly BPMN model.

**Result:** matched

**Matched processes:** Invoice Processing & Exception Resolution; Procure-to-Pay (P2P / S2P) — End-to-End Overview

**Usefulness:** Reiterates completeness prompts for portal-level success/failure, run-level completion, reporting, reconciliation, and downstream failure handling. Any such behavior not in the confirmed process or decisions remains an open item, not an assumed route.

## Phase: TO-BE — pre-model completeness check

**Focus:** Final check for missing activities, outcomes, rework, exception paths, waits, handoffs, audit evidence, and fallback routes before drafting the nightly BPMN model.

**Result:** matched

**Matched processes:** Invoice Processing & Exception Resolution; Procure-to-Pay (P2P / S2P) — End-to-End Overview

**Usefulness:** Confirms completeness prompts for nightly initiation, portal-level processing and checkpoint outcomes, reporting, audit records, and possible downstream failures. Suggestions not established by confirmed facts remain explicit open items rather than modeled business rules.

## Phase: TO-BE — SAP allocation handoff

**Focus:** Future handling when SAP vendor-master lookup cannot match cost-centre/GL allocation; the user scoped the detailed exception workflow as adjacent and requested only a handoff from the nightly invoice-download map.

**Result:** matched

**Matched processes:** Invoice Processing & Exception Resolution; Procure-to-Pay (P2P / S2P) — End-to-End Overview

**Usefulness:** Supports a traceable handoff with invoice identity, exception reason, task result, and notification evidence. Process patterns are guidance only; the user-confirmed boundary is a handoff, not an expanded invoice-allocation workflow in the nightly map.

## Phase: TO-BE — SAP allocation boundary correction

**Focus:** Separate daily portal invoice detection/download from adjacent SAP capture, allocation, and AP email; confirm the portal checkpoint boundary and the allocation handoff.

**Result:** matched

**Matched processes:** Invoice Processing & Exception Resolution; Procure-to-Pay (P2P / S2P) — End-to-End Overview

**Usefulness:** Supports traceable exception handoffs without importing standard invoice lifecycle steps into the nightly process. The user confirmed that successful download completes nightly portal work and advances the portal checkpoint; manual CC/GL allocation and AP email are adjacent, and the map shows only a handoff.

## Phase: TO-BE — final pre-model completeness check

**Focus:** Validate the nightly municipal invoice-download model's activities, outcomes, retry paths, exceptions, handoffs, evidence, and fallback routes after the confirmed SAP/AP boundary correction.

**Result:** matched

**Matched process:** Invoice Processing & Exception Resolution

**Usefulness:** Useful as a loose checklist for per-portal and run-level terminal outcomes, retry/continue behavior, handoffs, audit evidence, and failure fallbacks. Suggestions beyond user-confirmed behavior remain open items, not modeled facts.

## Phase: PDD

**Focus:** PDD terminology, glossary, KPI and control patterns, exception language, and completeness for the confirmed nightly municipal invoice retrieval process.

**Result:** matched

**Matched processes:** Invoice Processing & Exception Resolution; Procure-to-Pay (P2P / S2P) — End-to-End Overview

**Usefulness:** Useful terminology and completeness prompts for retrieval-only scope, operational measures, audit evidence, and bounded exception language. Broader P2P activities and unconfirmed KPI targets remain out of scope or open items.

## Phase: TO-BE — three-lane integration and data-entity confirmation

**Focus:** Clarified three-lane operation, account-period tracking, portal and credential access including OTP, register/storage, email intake and reporting, separate SAP handoff, and confirmed records for runs, transactions, documents, files, deliveries, results, and configuration.

**Result:** matched

**Matched processes:** Digital Mailroom; Invoice Processing & Exception Resolution; Procure-to-Pay (P2P / S2P) — End-to-End Overview

**Usefulness:** Offers optional patterns for account-period tracking, duplicate/revision distinction, mailbox intake, retrying undelivered mail from saved files, and audit fields. Confirmed user design takes precedence: seven records are Run, Transaction, Statement/Invoice, File, Delivery, Result, and Configuration; processing/delivery status is persisted and linked to saved PDFs; duplicate identity includes municipality/account/document type/official number when available, with final match fields pending sample invoices; SAP handoff status is separate from collection completion. SharePoint remains a proposed technology, and recipients, per-portal behavior, Maestro need, and exact handoff contract remain unresolved.

## Phase: TO-BE — final exception and handoff completeness

**Focus:** Recheck unresolved account-level outcomes, portal-unavailable retry, OTP pause, Finance mailbox intake, tracked delivery/retry, Finance summary, technical escalation, audit evidence, and separate SAP handoff before the corrected map.

**Result:** matched

**Matched processes:** Digital Mailroom; Invoice Processing & Exception Resolution; Procure-to-Pay (P2P / S2P) — End-to-End Overview

**Usefulness:** Provides optional exception states and audit checks for held/failed items, authorised OTP, inbound-message lineage, delivery attempts, and handoff outcomes. Do not import unconfirmed queues, SLA/escalation timers, message validation controls, retry counts other than portal unavailable once, or extra role assignments. Confirmed scope remains the three lanes and seven records; exact OTP timeout, technical alert recipients, mailbox rules/report recipients, and SAP contract remain open.

## Phase: TO-BE — AP mailbox handoff completeness

**Focus:** Model the user-confirmed collection-bot delivery of saved invoices to AP email and the separate bot that monitors the mailbox and picks invoices up for processing, without conflating Finance's run summary or the separate SAP handoff.

**Result:** matched

**Matched processes:** Invoice Processing & Exception Resolution; Digital Mailroom; Procure-to-Pay (P2P / S2P) — End-to-End Overview

**Usefulness:** Supports explicit message-based boundaries between collection and mailbox processing, traceable delivery and pickup outcomes, and duplicate-aware intake. Use only the confirmed AP email-to-second-bot handoff; mailbox identity, processing contract, retry/exhaustion policy, and any intake exception outcome remain open. Keep Finance summary and SAP allocation separate; do not import standard AP posting, manual fallback, or unconfirmed retry timings.

## Phase: Solution design

**Focus:** Planner grounding for the confirmed municipal invoice collection design, including deterministic portal retrieval, AP email handoff, Finance summary, exception controls, and explicit boundaries for the separate mailbox-monitoring bot and SAP allocation process.

**Result:** matched

**Matched processes:** Meter-to-Cash (M2C) — End-to-End Overview; Invoice Processing & Exception Resolution; Order to Cash (O2C) — End-to-End Overview

**Usefulness:** Invoice Processing & Exception Resolution is a loose benchmark for collection controls and exception handling; Meter-to-Cash and Order to Cash provide broader invoice lifecycle context. Use them for completeness prompts only. They do not expand the user-confirmed retrieval scope or establish local business rules.
