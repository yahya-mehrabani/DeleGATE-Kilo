export interface TrialResult { success: boolean; latencyMs: number; }
export interface BenchmarkReport { trials: number; successes: number; successRate: number; avgLatencyMs: number; }

export function summarize(results: TrialResult[]): BenchmarkReport {
  const successes = results.filter((r) => r.success).length;
  const avg = results.reduce((a, r) => a + r.latencyMs, 0) / (results.length || 1);
  return { trials: results.length, successes, successRate: successes / (results.length || 1), avgLatencyMs: avg };
}
