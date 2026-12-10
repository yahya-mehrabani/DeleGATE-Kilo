# Domain Model

Entities:

- Task: objective, constraints, repo/workspace, permitted effects, deadline/budget, deliverables, stages.
- Stage/Subtask: bounded work unit, dependencies (DAG).
- ExecutionAttempt: per-worker attempt with identity, context, terminal outcome.
- Worker: runtime process + session identity, agent/model identity.
- AgentDefinition: adapter type, version, config.
- ModelProvider: model/provider identity, account/quota context.
- Workspace: worktree/clone path, branch, artifact handoff.
- IsolationProfile/Envelope: policy, backend, verified state.
- PermissionTier: scope of allowed actions.
- PolicyDecision: allow/deny + reason.
- CapabilityProfile: operational capabilities per fingerprint.
- ConfigFingerprint: canonical hash of relevant dimensions (no secrets).
- EvidenceRecord: level (Verified/Observed/Declared/Inferred/Unknown/Contradicted), scope, source, procedure, result, timestamp, env, limitations.
- BenchmarkTask/Run/Measurement/Judgement.
- ProviderAccount/QuotaPool/Budget/Usage.
- Event/AuditRecord/DiagnosticResult/FailureClassification.

State transitions: Task -> planned -> dispatched -> running -> (succeeded/failed/blocked/partial/cancelled/timed_out/unknown) -> accepted/rejected by human.

Invariants: no dispatch without verified isolation + current evidence; no auto-approve outside pre-authorized scope; worker output untrusted.
Idempotency: retry must not duplicate dispatch/artifact application.
Retention: raw output redacted; secrets never stored.
