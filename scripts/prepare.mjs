import { spawnSync } from "node:child_process";

const git = spawnSync("git", ["rev-parse", "--is-inside-work-tree"], {
  encoding: "utf-8",
});
if (git.status === 0) {
  const result = spawnSync("lefthook", ["install"], { stdio: "inherit" });
  process.exitCode = result.status ?? 1;
} else {
  console.log(
    "Lefthook configured. Hook installation is skipped in this source-only workspace; run pnpm prepare after git init/clone."
  );
}
