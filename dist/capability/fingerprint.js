import { createHash } from "node:crypto";
export function fingerprint(input) {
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
