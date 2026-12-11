import { existsSync } from "node:fs";
export function discoverAgent(path) {
    return { found: existsSync(path), path };
}
