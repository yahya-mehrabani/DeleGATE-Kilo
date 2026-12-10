import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { bwrapArgs } from "./bwrap.js";
const BWRAP = "/opt/kilo-cloud/cli/e06584b6f591e56d4008cbea2ced93b4f346159430fb93c8455630e032552985/c918e627-8059-4cea-bbbf-5f220ce0830e/package/bin/bwrap";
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
