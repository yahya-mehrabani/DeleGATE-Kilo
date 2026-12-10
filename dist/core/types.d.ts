export type TerminalOutcome = "succeeded" | "failed" | "blocked" | "partial" | "cancelled" | "timed_out" | "unknown";
export interface ExecutionContext {
    taskId: string;
    stageId: string;
    attemptId: string;
    workerId: string;
    agentId: string;
    modelProvider: string;
    modelId: string;
    runtime: {
        backend: string;
        version: string;
    };
    workspace: {
        path: string;
        branch: string;
        baseCommit: string;
    };
    isolation: {
        profileId: string;
        backend: string;
        verified: boolean;
        verifiedAt: number;
    };
    permissions: {
        tier: string;
        allowedActions: string[];
    };
    policyDecisionId: string;
    timeoutMs: number;
    envAllowlist: string[];
    args: string[];
    cwd: string;
    createdAt: number;
}
export interface NormalizedEvent {
    eventId: string;
    attemptId: string;
    type: string;
    timestamp: number;
    payload: unknown;
    sequence: number;
}
