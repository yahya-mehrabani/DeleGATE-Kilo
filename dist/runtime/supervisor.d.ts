import { ExecutionContext, TerminalOutcome } from "../core/types.js";
export interface RunResult {
    outcome: TerminalOutcome;
    exitCode: number | null;
    stdout: string;
    stderr: string;
    timedOut: boolean;
    cancelled: boolean;
}
export declare function runWorker(ctx: ExecutionContext): Promise<RunResult>;
