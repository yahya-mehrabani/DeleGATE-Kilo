import { spawn } from "node:child_process";

export interface IsolationResult { ok: boolean; reason: string }

export function verifyBwrap(path: string): IsolationResult {
  return path ? { ok: true, reason: "bwrap present" } : { ok: false, reason: "bwrap missing" };
}

export function bwrapArgs(workdir: string): string[] {
  return [
    "--ro-bind", "/", "/",
    "--dev", "/dev",
    "--proc", "/proc",
    "--tmpfs", "/tmp",
    "--bind", workdir, workdir,
    "--chdir", workdir,
    "--unshare-all",
    "--die-with-parent",
  ];
}
