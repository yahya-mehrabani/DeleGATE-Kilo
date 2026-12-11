import { test } from "node:test";
import assert from "node:assert/strict";
import { runWorker } from "./supervisor.js";
import { ExecutionContext } from "../core/types.js";

function ctx(overrides: Partial<ExecutionContext> = {}): ExecutionContext {
  return {
    taskId: "t1", stageId: "s1", attemptId: "a1", workerId: "w1",
    agentId: "mock", modelProvider: "mock", modelId: "mock",
    runtime: { backend: "proc", version: "1" },
    workspace: { path: "/tmp/scratchpad", branch: "main", baseCommit: "abc" },
    isolation: { profileId: "p", backend: "none", verified: true, verifiedAt: Date.now() },
    permissions: { tier: "read", allowedActions: [] },
    policyDecisionId: "pd1",
    timeoutMs: 5000,
    envAllowlist: [],
    args: [process.execPath, "-e", "process.exit(0)"],
    cwd: "/tmp/scratchpad",
    createdAt: Date.now(),
    ...overrides,
  };
}

test("policy blocks unverified isolation", async () => {
  const r = await runWorker(ctx({ isolation: { profileId: "p", backend: "none", verified: false, verifiedAt: Date.now() } }));
  assert.equal(r.outcome, "blocked");
});

test("successful exit yields succeeded (pending adjudication)", async () => {
  const r = await runWorker(ctx());
  assert.equal(r.outcome, "succeeded");
  assert.equal(r.exitCode, 0);
});

test("timeout yields timed_out", async () => {
  const r = await runWorker(ctx({ args: [process.execPath, "-e", "setTimeout(()=>{},100000)"], timeoutMs: 200 }));
  assert.equal(r.outcome, "timed_out");
});
