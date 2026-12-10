import { ExecutionContext } from "../core/types.js";

export function policyCheck(ctx: ExecutionContext): { allow: boolean; reason: string } {
  if (!ctx.isolation.verified) {
    return { allow: false, reason: "isolation not verified" };
  }
  if (!ctx.args || ctx.args.length === 0) {
    return { allow: false, reason: "no args" };
  }
  // no shell string: args array only (enforced by type)
  return { allow: true, reason: "ok" };
}
