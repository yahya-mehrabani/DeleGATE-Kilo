import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { provisionWorkspace, cleanupWorkspace } from "./provisioner.js";
test("provision creates dir, cleanup removes", () => {
    const base = mkdtempSync(join(tmpdir(), "ws-"));
    const dir = provisionWorkspace(base, "a1");
    assert.ok(dir.endsWith("a1"));
    cleanupWorkspace(dir);
    assert.ok(!existsSync(dir));
});
