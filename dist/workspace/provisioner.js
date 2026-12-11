import { mkdirSync, rmSync, existsSync } from "node:fs";
import { join } from "node:path";
export function provisionWorkspace(base, attemptId) {
    const dir = join(base, attemptId);
    mkdirSync(dir, { recursive: true });
    return dir;
}
export function cleanupWorkspace(dir) {
    if (existsSync(dir))
        rmSync(dir, { recursive: true, force: true });
}
