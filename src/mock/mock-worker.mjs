#!/usr/bin/env node
// Deterministic mock worker: prints a JSON event line, then exits 0.
console.log(JSON.stringify({ type: "result", success: true, summary: "mock done" }));
process.exit(0);
