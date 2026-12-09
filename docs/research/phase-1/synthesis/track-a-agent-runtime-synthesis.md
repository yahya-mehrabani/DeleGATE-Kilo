# Track A — Agent and Runtime Ecosystem Synthesis

Date: 2026-12-09. Local environment: Debian 13 trixie, kernel 6.18.66 microVM, root.

## Input inventory

- No prior external reports exist in repo; research conducted fresh via webfetch and direct CLI probing.
- Local inventory subagent: only opencode 1.19.6 (on PATH) and kilo2 v0.0.0-v2-141 (off-PATH) present. All other candidate CLIs absent.

## Candidate: opencode 1.19.6 (verified)

- Source: npm package opencode-ai; binary /usr/local/bin/opencode -> .../opencode.exe (Bun-compiled). Exec-probed help (verified).
- Headless: `opencode run [message..]` with `--format json` (raw JSON events). Also `opencode serve` (headless server), `opencode web`.
- Model: `-m provider/model`, `--variant` for reasoning effort.
- Session: `-c` continue, `-s` session id, `--fork`.
- Permissions: `--auto` auto-approve non-denied permissions (dangerous); default requires approval.
- MCP: `opencode mcp` manage servers. Plugins supported. ACP server available.
- Isolation: none built-in verified; relies on host. Plugins/MCP untrusted until contained.
- Status: operationally verified (help + version). Model identity via `--model` requested; observed model not yet captured (requires live run with provider).

## Candidate: kilo2 v0.0.0-v2-141 (partially verified)

- Path: /opt/kilo-cloud/.../package/bin/kilo2 (off PATH). Version from descriptor.json (verified file read). Help not exec-probed in this session (shell available to main; can probe).
- Bundled sandbox: bwrap + kilo-sandbox-seccomp + network relay (verified on disk). Strong isolation candidate.
- Status: declared/observed on disk; operational verification pending.

## Other candidates

- claude, codex, agy, copilot, pi, qoder, qwen, mimo, vibe, devin, herdr, aider, cline, gemini: ABSENT locally. Ecosystem-wide status unknown without network research; recorded as Unknown for local support.

## Five-lens analysis

- Architecture: adapter/runtime/workspace/isolation separation required; opencode has no enforced isolation -> needs external envelope.
- Implementation: opencode provides JSON event stream and session resume; suitable for adapter. kilo2 has bundled sandbox; promising.
- Security: no unattended dispatch without verified isolation; opencode `--auto` is a bypass flag, must not be used as sandbox.
- Evaluation: operational capability only; no task-quality claims.
- Critical: root user + no seccomp on current process; isolation must be verified before unattended.

## Implications

- Supported local agents for MVP: opencode (with external isolation), kilo2 (bundled sandbox). Heterogeneous comparison limited to these two.
- Unattended eligibility for opencode: BLOCKED until external isolation verified.

## Open

- Live model identity verification for opencode.
- kilo2 help/flags exec probe.
- Online ecosystem research for absent candidates (network research attempted; websearch 403, webfetch works for specific URLs).
