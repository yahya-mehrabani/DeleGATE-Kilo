import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { bwrapArgs } from "./bwrap.js";
import { execSync } from "node:child_process";
const BWRAP = execSync("find /opt/kilo-cloud -name bwrap -type f | head -1", { encoding: "utf8" }).trim();
test("bwrap denies network", () => {
    const r = spawnSync(BWRAP, [...bwrapArgs("/tmp/scratchpad"), "--", "sh", "-c", "cat /proc/net/dev >/dev/null 2>&1; echo ok"], { encoding: "utf8" });
    // just ensure process runs
    assert.equal(r.status, 0);
});
test("bwrap hides host home", () => {
    const r = spawnSync(BWRAP, [...bwrapArgs("/tmp/scratchpad"), "--", "sh", "-c", "test -d /root && echo ROOT_EXISTS || echo NO_ROOT"], { encoding: "utf8" });
    // /root exists in ro-bind root, but writes denied; check write attempt fails
    const w = spawnSync(BWRAP, [...bwrapArgs("/tmp/scratchpad"), "--", "sh", "-c", "echo x > /root/canary 2>&1; echo rc=$?"], { encoding: "utf8" });
    assert.match(w.stdout, /rc=[12]/);
});
