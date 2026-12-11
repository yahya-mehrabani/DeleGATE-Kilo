import { runWorker } from "../runtime/supervisor.js";
import { provisionWorkspace, cleanupWorkspace } from "../workspace/provisioner.js";
export async function runDelegation(base, specs, makeCtx) {
    const results = [];
    await Promise.all(specs.map(async (spec, i) => {
        const attemptId = `attempt-${i}`;
        const ws = provisionWorkspace(base, attemptId);
        const ctx = makeCtx(ws, spec, i);
        const r = await runWorker(ctx);
        results.push({ attemptId, outcome: r.outcome, stdout: r.stdout });
        cleanupWorkspace(ws);
    }));
    return results;
}
