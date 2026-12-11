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

export function isStale(rec: EvidenceRecord, now: number): boolean {
  return rec.expiresAt < now || rec.level === "Contradicted";
}

export function satisfiesUnattended(rec: EvidenceRecord, now: number): boolean {
  return rec.verified && rec.level === "Verified" && !isStale(rec, now);
}
