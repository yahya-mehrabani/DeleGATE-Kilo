# Contract: Normalized Worker Event (v0.1)

Events: started, output (stdout/stderr), progress, heartbeat, artifact, completed, failed, blocked, partial, cancelled, timed_out, unknown.

Fields: event_id, attempt_id, type, timestamp, payload (redacted), sequence.

Terminal outcomes: succeeded, failed, blocked, partial, cancelled, timed_out, unknown. A zero exit code or self-report alone does not imply succeeded; adjudication required.
