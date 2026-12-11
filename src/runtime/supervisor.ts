import { spawn } from "node:child_process";
import { ExecutionContext, TerminalOutcome } from "../core/types.js";

export interface RunResult {
  outcome: TerminalOutcome;
  exitCode: number | null;
  stdout: string;
  stderr: string;
  timedOut: boolean;
  cancelled: boolean;
}

export async function runWorker(ctx: ExecutionContext): Promise<RunResult> {
  const decision = (await import("../policy/policy.js")).policyCheck(ctx);
  if (!decision.allow) {
    return { outcome: "blocked", exitCode: null, stdout: "", stderr: decision.reason, timedOut: false, cancelled: false };
  }

  return new Promise((resolve) => {
    const child = spawn(ctx.args[0], ctx.args.slice(1), {
      cwd: ctx.cwd,
      env: Object.fromEntries(ctx.envAllowlist.map((k) => [k, process.env[k] ?? ""])),
      stdio: ["ignore", "pipe", "pipe"],
      detached: true,
    });

    let stdout = "";
    let stderr = "";
    let timedOut = false;
    let cancelled = false;
    const buffers = { stdout, stderr };
    child.stdout?.on("data", (d) => { buffers.stdout += d.toString(); if (buffers.stdout.length > 1_000_000) buffers.stdout = buffers.stdout.slice(-500_000); });
    child.stderr?.on("data", (d) => { buffers.stderr += d.toString(); if (buffers.stderr.length > 1_000_000) buffers.stderr = buffers.stderr.slice(-500_000); });

    const timer = setTimeout(() => {
      timedOut = true;
      try { process.kill(-child.pid!, "SIGKILL"); } catch { child.kill("SIGKILL"); }
    }, ctx.timeoutMs);

    child.on("close", (code) => {
      clearTimeout(timer);
      stdout = buffers.stdout; stderr = buffers.stderr;
      let outcome: TerminalOutcome = "unknown";
      if (timedOut) outcome = "timed_out";
      else if (code === 0) outcome = "succeeded"; // still requires adjudication upstream
      else outcome = "failed";
      resolve({ outcome, exitCode: code, stdout, stderr, timedOut, cancelled });
    });

    // expose cancel
    (child as any).__cancel = () => { cancelled = true; try { process.kill(-child.pid!, "SIGTERM"); } catch { child.kill("SIGTERM"); } };
  });
}
