export function summarize(results) {
    const successes = results.filter((r) => r.success).length;
    const avg = results.reduce((a, r) => a + r.latencyMs, 0) / (results.length || 1);
    return { trials: results.length, successes, successRate: successes / (results.length || 1), avgLatencyMs: avg };
}
