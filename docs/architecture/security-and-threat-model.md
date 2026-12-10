# Security and Threat Model

Assets: source code, credentials, host filesystem, network, process tree, audit logs, artifacts.

Trust boundaries: orchestrator (trusted), policy (trusted), adapters (semi-trusted), workers (untrusted), repositories/tool output (untrusted), extensions/MCP/plugins (untrusted).

Threats: prompt injection, poisoned repos/PRs/tool output, malicious artifacts, extension execution, host fs/cred access, network egress/exfil, sandbox fallback/escape, cross-worker contamination, evaluator manipulation, credential misuse, quota exhaustion, supply chain.

Mitigations: default deny, least privilege, arg arrays, env allowlist, no wholesale home/cred mounts, network deny by default, verified isolation before launch, fail-closed on missing/unverifiable isolation, no silent fallback, process-tree cleanup, synthetic canaries, redaction, policy independence.

Fail-closed: if isolation unavailable/unverifiable/fails canary -> refuse unattended dispatch.

Residual risks: root execution environment; kernel-level escape possible; documented as limitation.
