---
friendly_name: KPIs and monitoring
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T09:47:14Z
sources:
  - resource: /as-is/metrics.md
    title: Current Metrics — UAT outcome and missing production baselines
  - resource: /to-be/controls-and-reconciliation.md
    title: Controls and Reconciliation — daily control totals
  - resource: /process-knowledge.md
    title: Process knowledge — TO-BE monitoring and KPI patterns
---

# KPIs and Monitoring

## KPI catalogue

Track each measure overall and by municipality, portal, statement period type, outcome code, configuration version, and adapter version:

- eligible work items;
- first-attempt success rate;
- validated download success rate;
- business no-result rate;
- technical failure rate;
- retry rate and average attempts;
- average and percentile transaction duration;
- end-to-end run completion time;
- portal availability and authentication failure rate;
- account-search and period-validation failure rate;
- file-validation failure rate;
- duplicate-suppression count;
- statement-email success, bounce, and pending rate;
- daily-report delivery timeliness;
- open-exception count and age;
- reprocessing rate;
- configuration/UAT lead time; and
- reconciliation variance count.

No generic utility benchmark is adopted as a target. The client and technical owner must approve numeric baselines and targets using production evidence.

## Monitoring signals

Alert on:

- missing daily run;
- abnormal input-volume variance;
- portal-specific success-rate drop;
- repeated authentication or adapter failures;
- growing exception age;
- duplicate-suppression spikes;
- late statement or report delivery;
- file-validation anomalies;
- database or mailbox unavailability; and
- reconciliation imbalance.

## Reporting

The daily report should show control totals and account-level outcomes by municipality. It should distinguish retrieval success from statement-email success and should identify carried-forward exceptions and excluded/disabled profiles.

## Client-owned targets

Production volumes, peak periods, completion deadline, report deadline, acceptable failure rate, exception-aging target, notification SLA, and alert recipients remain open until the client supplies or approves them.
