import { test } from "node:test";
import assert from "node:assert/strict";
import { fingerprint } from "./fingerprint.js";
test("fingerprint deterministic and order-insensitive for extensions", () => {
    const a = fingerprint({ agentBinaryVersion: "1.0", model: "m", effort: "high", isolationBackend: "bwrap", osKernel: "6.18", extensions: ["x", "y"] });
    const b = fingerprint({ agentBinaryVersion: "1.0", model: "m", effort: "high", isolationBackend: "bwrap", osKernel: "6.18", extensions: ["y", "x"] });
    assert.equal(a, b);
});
test("fingerprint changes when isolation changes", () => {
    const a = fingerprint({ agentBinaryVersion: "1.0", model: "m", effort: "high", isolationBackend: "bwrap", osKernel: "6.18", extensions: [] });
    const b = fingerprint({ agentBinaryVersion: "1.0", model: "m", effort: "high", isolationBackend: "none", osKernel: "6.18", extensions: [] });
    assert.notEqual(a, b);
});
