import { existsSync } from "node:fs";

export function discoverAgent(path: string): { found: boolean; path: string } {
  return { found: existsSync(path), path };
}
