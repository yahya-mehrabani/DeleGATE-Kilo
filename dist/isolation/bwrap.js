export function verifyBwrap(path) {
    return path ? { ok: true, reason: "bwrap present" } : { ok: false, reason: "bwrap missing" };
}
export function bwrapArgs(workdir) {
    return [
        "--ro-bind", "/", "/",
        "--dev", "/dev",
        "--proc", "/proc",
        "--tmpfs", "/tmp",
        "--bind", workdir, workdir,
        "--chdir", workdir,
        "--unshare-all",
        "--die-with-parent",
    ];
}
