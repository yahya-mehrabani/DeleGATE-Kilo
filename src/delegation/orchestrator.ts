import { runWorker } from "../runtime/supervisor.js";
import { provisionWorkspace, cleanupWorkspace } from "../workspace/provisioner.js";
import type { ExecutionContext } from "../core/types.js";

export interface WorkerSpec { agentId: string; args: string[]; }
export interface TaskResult { attemptId: string; outcome: string; stdout: string; }

export async function runDelegation(base: string, specs: WorkerSpec[], makeCtx: (ws: string, spec: WorkerSpec, i: number) => ExecutionContext): Promise<TaskResult[]> {
  const results: TaskResult[] = [];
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
