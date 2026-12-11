export interface IsolationResult {
    ok: boolean;
    reason: string;
}
export declare function verifyBwrap(path: string): IsolationResult;
export declare function bwrapArgs(workdir: string): string[];
