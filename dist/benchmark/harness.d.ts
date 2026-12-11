export interface TrialResult {
    success: boolean;
    latencyMs: number;
}
export interface BenchmarkReport {
    trials: number;
    successes: number;
    successRate: number;
    avgLatencyMs: number;
}
export declare function summarize(results: TrialResult[]): BenchmarkReport;
