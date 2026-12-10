# Lifecycle and State Machines

Worker attempt states: created -> provisioning_workspace -> isolation_verify -> policy_check -> launching -> running -> (terminal: succeeded|failed|blocked|partial|cancelled|timed_out|unknown) -> collecting_artifacts -> adjudicated.

Terminal outcome truth: zero exit code / idle / self-report alone never means success. Adjudication requires objective checks + (optional) review.

Cancellation: process-group termination, orphan reaping, partial results preserved but not success.

Timeout: same as cancellation with timed_out outcome.

Restart recovery: reload persisted state, mark in-flight attempts unknown/partial, do not auto-resume unsafe work.
