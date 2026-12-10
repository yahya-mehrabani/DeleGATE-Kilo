# Contract: Worker Execution Context (v0.1)

Immutable per attempt.

Required fields:
- task_id, stage_id, attempt_id
- worker_id, agent_id, model_provider, model_id
- runtime: { backend, version }
- workspace: { path, branch, base_commit }
- isolation: { profile_id, backend, verified: bool, verified_at }
- permissions: { tier, allowed_actions[] }
- policy_decision_id
- timeout_ms, budget
- env_allowlist: string[]
- args: string[] (no shell string)
- cwd
- created_at

Prohibited: secret values, hashes/derivatives of secrets, full host env.

Validation: all required present; isolation.verified must be true for unattended dispatch else policy denies.
Idempotency: attempt_id unique; duplicate dispatch rejected.
Trust level: orchestrator-authored; worker cannot mutate.
