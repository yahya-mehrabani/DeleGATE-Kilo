import { test } from "node:test";
import assert from "node:assert/strict";
import { isDrift } from "./drift.js";
test("drift detected on fingerprint change", () => {
    assert.equal(isDrift("a", "b"), true);
    assert.equal(isDrift("a", "a"), false);
});
