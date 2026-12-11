# Architecture Overview

DeleGATE is a modular monolith (Node/TS) with clear boundaries:

- Orchestrator (application layer): task/stage/workflow state, dispatch requests.
- Policy service (deterministic): authorization/safety before dispatch and sensitive actions. No LLM override.
- Agent adapter registry: per-agent CLI/API invocation, protocol parsing, session, permission mapping, capabilities.
- Runtime/process supervisor: spawn, streams, timeout, cancel, terminate, reap.
- Workspace provisioner: per-worker worktree/clone, cleanup, artifact handoff.
- Isolation envelope/provider: filesystem/network/process/privilege/credential/resource boundaries, verified before launch.
- Capability/evidence registry: operational capabilities + fingerprints + freshness.
- Diagnostics/evaluation: separate from eligibility.
- Selection: manual + transparent rules first; optional decision model default-off.
- Persistence: tasks, attempts, artifacts, events, audit, quota/usage.

Trust boundaries: worker output is untrusted data. Policy runs independently after selection. Isolation must be active+verified or dispatch refused (fail-closed). No silent fallback to bare host.

Deployment: single process, local filesystem state. No microservices unless evidence justifies.
