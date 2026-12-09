# Assumptions and Blockers

## Assumptions

- A1: TypeScript/Node (Bun-compatible) stack; reversible pending Phase 2.
- A2: Running as root is environmental; production targets non-root. Flag in security reports.
- A3: opencode 1.19.6 available for cross-agent testing without auth.
- A4: No external credentials; live provider calls bounded/opt-in/mocked.
- A5: No prior research corpus exists in repo; Phase 1 must be produced fresh (user's prompt references expected files not present).

## Blockers

- B1: Running as root. Implication: cannot claim safe production baseline; isolation must be verified for non-root. Mitigation: document; test with a non-root user where possible.
- B2: No Python/Go/Rust toolchains. Mitigation: use Node/TS stack.
- B3: Network access for research unknown; will attempt webfetch/websearch. If unavailable, mark research gaps.
