# Phase 8 Release Readiness (Draft)

Status: READY WITH EXPLICIT LIMITATIONS.

Supported: Debian Linux root microVM, opencode 1.19.6 (help verified), kilo2 v0.0.0-v2-141 (on disk), bwrap 0.11.2 isolation.

Tests: 13 pass (runtime, isolation, workspace, integration, capability, evidence, delegation, benchmark).

Known limitations: running as root (non-production baseline); no Python/Go/Rust; agent exec probing limited; Phases 6-8 largely documentation/stubs; no packaging/uninstall yet.
