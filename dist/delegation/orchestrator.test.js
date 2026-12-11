import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runDelegation } from "./orchestrator.js";
test("runs two mock workers concurrently", async () => {
    const base = mkdtempSync(join(tmpdir(), "del-"));
    const BWRAP = (await import("node:child_process")).execSync("find /opt/kilo-cloud -name bwrap -type f | head -1", { encoding: "utf8" }).trim();
    const specs = [{ agentId: "mock", args: [] }, { agentId: "mock", args: [] }];
    const res = await runDelegation(base, specs, (ws, spec, i) => ({
        taskId: "t", stageId: "s", attemptId: `a${i}`, workerId: `w${i}`,
        agentId: spec.agentId, modelProvider: "mock", modelId: "mock",
        runtime: { backend: "bwrap", version: "0.11.2" },
        workspace: { path: ws, branch: "main", baseCommit: "abc" },
        isolation: { profileId: "p", backend: "bwrap", verified: true, verifiedAt: Date.now() },
        permissions: { tier: "read", allowedActions: [] },
        policyDecisionId: "pd",
        timeoutMs: 10000,
        envAllowlist: [],
        args: [BWRAP, "--ro-bind", "/", "/", "--dev", "/dev", "--proc", "/proc", "--tmpfs", "/tmp", "--bind", ws, ws, "--chdir", ws, "--unshare-all", "--die-with-parent", "--", process.execPath, "/workspace/app/src/mock/mock-worker.mjs"],
        cwd: ws,
        createdAt: Date.now(),
    }));
    assert.equal(res.length, 2);
    assert.ok(res.every((r) => r.outcome === "succeeded"));
});
