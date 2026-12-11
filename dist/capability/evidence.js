export function isStale(rec, now) {
    return rec.expiresAt < now || rec.level === "Contradicted";
}
export function satisfiesUnattended(rec, now) {
    return rec.verified && rec.level === "Verified" && !isStale(rec, now);
}
