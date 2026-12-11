export type EvidenceLevel = "Verified" | "Observed" | "Declared" | "Inferred" | "Unknown" | "Contradicted";
export interface EvidenceRecord {
    id: string;
    fingerprint: string;
    level: EvidenceLevel;
    scope: string;
    createdAt: number;
    expiresAt: number;
    verified: boolean;
}
export declare function isStale(rec: EvidenceRecord, now: number): boolean;
export declare function satisfiesUnattended(rec: EvidenceRecord, now: number): boolean;
