import { test } from "node:test";
import assert from "node:assert/strict";
import { satisfiesUnattended, isStale } from "./evidence.js";

test("verified non-stale satisfies unattended", () => {
  const rec = { id: "e", fingerprint: "f", level: "Verified" as const, scope: "s", createdAt: 0, expiresAt: 1000, verified: true };
  assert.equal(satisfiesUnattended(rec, 500), true);
});

test("expired does not satisfy", () => {
  const rec = { id: "e", fingerprint: "f", level: "Verified" as const, scope: "s", createdAt: 0, expiresAt: 1000, verified: true };
  assert.equal(satisfiesUnattended(rec, 2000), false);
  assert.equal(isStale(rec, 2000), true);
});
