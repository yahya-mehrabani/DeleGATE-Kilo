import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { runWorker } from "../runtime/supervisor.js";
import { provisionWorkspace, cleanupWorkspace } from "../workspace/provisioner.js";
import { bwrapArgs } from "../isolation/bwrap.js";
import { execSync } from "node:child_process";
const BWRAP = execSync("find /opt/kilo-cloud -name bwrap -type f | head -1", { encoding: "utf8" }).trim();
const MOCK = fileURLToPath(new URL("../../src/mock/mock-worker.mjs", import.meta.url));
test("integrated mock worker under bwrap succeeds", async () => {
    const base = mkdtempSync(join(tmpdir(), "ws-"));
    const ws = provisionWorkspace(base, "int1");
    const ctx = {
        taskId: "t", stageId: "s", attemptId: "a", workerId: "w",
        agentId: "mock", modelProvider: "mock", modelId: "mock",
        runtime: { backend: "bwrap", version: "0.11.2" },
        workspace: { path: ws, branch: "main", baseCommit: "abc" },
        isolation: { profileId: "p", backend: "bwrap", verified: true, verifiedAt: Date.now() },
        permissions: { tier: "read", allowedActions: [] },
        policyDecisionId: "pd",
        timeoutMs: 10000,
        envAllowlist: [],
        args: [BWRAP, ...bwrapArgs(ws), "--", process.execPath, MOCK],
        cwd: ws,
        createdAt: Date.now(),
    };
    const r = await runWorker(ctx);
    assert.equal(r.outcome, "succeeded");
    assert.match(r.stdout, /mock done/);
    cleanupWorkspace(ws);
});
