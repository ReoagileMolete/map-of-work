---
friendly_name: Expected benefits
generated:
  by: business-analysis/1.7.0
  at: 2026-11-23T10:58:57Z
sources:
  - resource: /to-be/overview.md
    title: Future-State Overview — expanded nightly scope and checkpoint behavior
  - resource: /to-be/transformation-decisions.md
    title: Target Changes — confirmed retries, continuation, and adjacent handoff
  - resource: /as-is/overview.md
    title: Current Process Overview — five-portal baseline and expansion need
---

# Expected Benefits

The future nightly process is designed to extend municipal invoice coverage from five current production portals to 19 portals after the 14-portal group passes UAT. This expands the nightly process's reach while keeping the release gate explicit.

Independent per-portal processing and checkpointing make portal outcomes distinguishable: a persistent failure retains its checkpoint while other portals continue, and an invoice download advances only its own portal checkpoint. A no-new-invoice result is recorded without advancing the checkpoint. This supports clearer recovery and operational follow-up without making adjacent SAP capture, manual CC/GL allocation, or AP email a nightly completion dependency.

Recording persistent portal failures, notifying Operations/Support, and retaining daily run/report outcomes is intended to improve exception visibility. Quantified benefits, target success rates, time savings, service levels, and reporting thresholds have not been established; see [open questions](../queries/open-questions.md) and [KPIs and monitoring](kpis-and-monitoring.md).
