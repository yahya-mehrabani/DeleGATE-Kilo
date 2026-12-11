# Component Model

Components and dependency direction (core -> adapters):

1. Orchestrator depends on: Policy, Adapter Registry, Runtime Supervisor, Workspace Provisioner, Isolation Provider, Capability Registry, Persistence, Observability.
2. Policy service: no dependencies on LLM/worker; pure deterministic rules.
3. Agent Adapter: depends on Runtime Supervisor interface, Workspace paths, Policy-approved context.
4. Runtime Supervisor: OS process management only.
5. Workspace Provisioner: git worktree/clone management.
6. Isolation Provider: backend-specific (bwrap/seccomp, containers, none).
7. Capability Registry: fingerprints + evidence records.
8. Diagnostics: runs smoke tests in disposable isolation.
9. Selection: manual pin + rule engine; optional selector behind flag.
10. Evaluation: benchmark harness, judges.
11. Quota/Budget: admission control.
12. Observability: structured logs/metrics/traces with redaction.

Interfaces are contract-versioned (see docs/contracts/).
