import { test } from "node:test";
import assert from "node:assert/strict";
import { summarize } from "./harness.js";
test("summarize computes rate and avg", () => {
    const r = summarize([{ success: true, latencyMs: 10 }, { success: false, latencyMs: 20 }]);
    assert.equal(r.trials, 2);
    assert.equal(r.successes, 1);
    assert.equal(r.successRate, 0.5);
    assert.equal(r.avgLatencyMs, 15);
});
