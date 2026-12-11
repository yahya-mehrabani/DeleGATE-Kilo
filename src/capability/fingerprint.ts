import { createHash } from "node:crypto";

export interface FingerprintInput {
  agentBinaryVersion: string;
  model: string;
  effort: string;
  isolationBackend: string;
  osKernel: string;
  extensions: string[];
}

export function fingerprint(input: FingerprintInput): string {
  const canonical = JSON.stringify({
    agentBinaryVersion: input.agentBinaryVersion,
    model: input.model,
    effort: input.effort,
    isolationBackend: input.isolationBackend,
    osKernel: input.osKernel,
    extensions: [...input.extensions].sort(),
  });
  return createHash("sha256").update(canonical).digest("hex");
}
