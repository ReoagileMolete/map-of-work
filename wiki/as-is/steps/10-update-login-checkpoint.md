---
friendly_name: Update login checkpoint
generated:
  by: business-analysis/1.7.0
  at: 2026-11-20T10:41:46Z
verified:
  - by: human:reoagile@firtech.co.za
    at: 2026-11-20T12:56:03Z
sources:
  - resource: /as-is/overview.md
    title: Current Process Overview — nightly incremental portal check
  - resource: /as-is/scheduling-and-triggers.md
    title: Scheduling and Triggers — previous successful login/checkpoint
---

# Update Login Checkpoint

**Actor:** Automation runtime.

**Applications:** Checkpoint persistence used by the process; exact storage is not stated.

**Screens / UI surfaces:** No user-facing screen is stated.

**Inputs:** The nightly run outcome and the current login/check time.

**Outputs:** Updated last successful login/checkpoint used by the next nightly run.

**Decision points:** The process must determine whether a failed or partial run advances the checkpoint; this behavior is not yet confirmed.

**Exceptions noted:** Checkpoint write failure, missing checkpoint, duplicate checkpoint, and partial-run checkpoint handling are open details.

**Estimated time:** Not stated.
