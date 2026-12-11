import type { ExecutionContext } from "../core/types.js";
export interface WorkerSpec {
    agentId: string;
    args: string[];
}
export interface TaskResult {
    attemptId: string;
    outcome: string;
    stdout: string;
}
export declare function runDelegation(base: string, specs: WorkerSpec[], makeCtx: (ws: string, spec: WorkerSpec, i: number) => ExecutionContext): Promise<TaskResult[]>;
