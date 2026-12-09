# Track B — Existing Projects and Architecture Synthesis

Date: 2026-12-09. Repository has no prior research corpus; network search returned 403, but webfetch works for specific URLs.

## Input inventory

- No existing external reports in docs/research/phase-1/external/track-b-project-landscape/. Fresh research limited.

## Findings

- Named reference projects (claude-delegate-skill, cli-agent-skills, skill-codex, adversarial-peers, codex-plugin-cc, cc-multi-cli-plugin, mco, Herdr, T3 Code, Traycer, OpenHands, SWE-agent, Aider, LangGraph, CrewAI, AutoGen) have NOT been inspected yet; require targeted webfetch/github inspection.
- No direct code reuse assessed; license compatibility with Apache-2.0 pending.

## Five-lens

- Architecture: prefer modular monolith; reuse patterns via adoption records, not wholesale copy.
- Implementation: scheduling/DAG/worktree/retry patterns to be extracted.
- Security: license + supply chain review before any dependency.
- Evaluation: benchmark methodology separate from operational eligibility.
- Critical: do not select projects by stars.

## Open

- Canonical URL/version/license inspection for each named project.
- Adoption records (docs/architecture/decisions or contracts).
- At least one alternative comparison per consequential choice.
