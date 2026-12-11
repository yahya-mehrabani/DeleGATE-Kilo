export interface FingerprintInput {
    agentBinaryVersion: string;
    model: string;
    effort: string;
    isolationBackend: string;
    osKernel: string;
    extensions: string[];
}
export declare function fingerprint(input: FingerprintInput): string;
