# Deployment and Platform Model

- Primary target: Linux (Debian) non-root user; WSL2 secondary.
- macOS/Windows: conditional/unverified.
- No routine root execution. Current environment runs as root -> flagged as non-production baseline.
- Isolation backend: Kilo bundled bwrap+seccomp+relay (candidate), or system bwrap if available, or container runtime if available. Verify before use.
- Packaging: local distribution artifact (npm/bun) + docs. No deploy/publish.
