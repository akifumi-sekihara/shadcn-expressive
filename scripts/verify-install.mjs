// End-to-end shadcn CLI lifecycle in disposable projects only.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const root = process.cwd();
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "expressive-install-"));
const logDir = path.join(root, ".artifacts", "install");
fs.mkdirSync(logDir, { recursive: true });
let counter = 0;
function run(command, args, cwd) {
  const result = spawnSync(command, args, {
    cwd,
    encoding: "utf-8",
    timeout: 180_000,
    env: { ...process.env, CI: "true" },
  });
  const output = `${result.stdout ?? ""}${result.stderr ?? ""}`;
  fs.writeFileSync(
    path.join(
      logDir,
      `${String((counter += 1)).padStart(2, "0")}-${command}.log`
    ),
    output
  );
  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(" ")} failed:\n${output}`);
  }
  return output;
}
function cli(args) {
  return run("pnpm", ["exec", "shadcn", ...args], root);
}
function hash(file) {
  return createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}
const origin = process.env.REGISTRY_ORIGIN || "http://127.0.0.1:5173";
const url = (name) => `${origin}/r/v0.2.0/base-nova/${name}.json`;
cli([
  "init",
  "--template",
  "vite",
  "--base",
  "base",
  "--preset",
  "nova",
  "--name",
  "consumer",
  "--cwd",
  scratch,
  "--no-monorepo",
  "--yes",
]);
const consumer = path.join(scratch, "consumer");
// Alternate alias tests target placeholder and import rewriting.
const configPath = path.join(consumer, "components.json");
const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
config.aliases.ui = "@/design/ui";
config.registries = {
  "@expressive": `${origin}/r/v0.2.0/base-nova/{name}.json`,
};
fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
fs.mkdirSync(path.join(consumer, "src/design/ui"), { recursive: true });
fs.copyFileSync(
  path.join(consumer, "src/components/ui/button.tsx"),
  path.join(consumer, "src/design/ui/button.tsx")
);
run("git", ["init"], consumer);
run("git", ["add", "."], consumer);
run(
  "git",
  [
    "-c",
    "user.name=Expressive install test",
    "-c",
    "user.email=test@example.invalid",
    "commit",
    "-m",
    "Disposable consumer baseline",
  ],
  consumer
);
const snapshot = Object.fromEntries(
  [
    "components.json",
    "package.json",
    "pnpm-lock.yaml",
    "src/index.css",
    "src/lib/utils.ts",
  ].map((name) => [name, hash(path.join(consumer, name))])
);
const button = path.join(consumer, "src/design/ui/button.tsx");
fs.appendFileSync(
  button,
  "\n// local customization: preserve during previews\n"
);
const edited = hash(button);
const preview = cli([
  "add",
  "@expressive/button",
  "--cwd",
  consumer,
  "--dry-run",
]);
assert.match(preview, /overwrite/u);
assert.equal(hash(button), edited);
cli(["add", "@expressive/button", "--cwd", consumer, "--diff"]);
assert.equal(hash(button), edited);
const names = JSON.parse(fs.readFileSync("docs/upstream.json", "utf-8")).items;
cli(["add", ...names.map(url), "--cwd", consumer, "--yes", "--overwrite"]);
assert.equal(hash(configPath), snapshot["components.json"]);
assert.equal(
  hash(path.join(consumer, "src/index.css")),
  snapshot["src/index.css"]
);
assert.equal(
  hash(path.join(consumer, "src/lib/utils.ts")),
  snapshot["src/lib/utils.ts"]
);
for (const name of names) {
  const file = path.join(consumer, `src/design/ui/${name}.tsx`);
  assert.ok(fs.existsSync(file));
  assert.doesNotMatch(
    fs.readFileSync(file, "utf-8"),
    /IconPlaceholder|@\/registry\/|@\/components\/ui\//u
  );
}
const exports = [];
for (const name of names) {
  exports.push(
    `import * as ui_${name.replaceAll("-", "_")} from "./design/ui/${name}";`
  );
}
fs.writeFileSync(
  path.join(consumer, "src/App.tsx"),
  `${exports.join("\n")}\nexport default function App(){ return <main>{[${names.map((n) => `Object.keys(ui_${n.replaceAll("-", "_")}).length`).join(",")}].join(",")}</main> }\n`
);
run("pnpm", ["build"], consumer);
const installed = names.map((name) =>
  hash(path.join(consumer, `src/design/ui/${name}.tsx`))
);
cli(["add", ...names.map(url), "--cwd", consumer, "--yes", "--overwrite"]);
assert.deepEqual(
  names.map((name) => hash(path.join(consumer, `src/design/ui/${name}.tsx`))),
  installed
);
// Optional CSS and recipes must also install successfully.
cli([
  "add",
  url("theme"),
  url("recipe-input-chip"),
  "--cwd",
  consumer,
  "--yes",
  "--overwrite",
]);
run("pnpm", ["build"], consumer);
run("git", ["reset", "--hard", "HEAD"], consumer);
run("git", ["clean", "-fd"], consumer);
for (const [name, digest] of Object.entries(snapshot)) {
  assert.equal(hash(path.join(consumer, name)), digest);
}
assert.equal(run("git", ["status", "--porcelain"], consumer).trim(), "");
fs.writeFileSync(
  path.join(logDir, "result.json"),
  JSON.stringify(
    {
      passed: true,
      cli: "4.21.0",
      consumer,
      items: names.length,
      checks: [
        "init base/nova",
        "custom ui alias",
        "namespace",
        "dry-run preserves edits",
        "diff preserves edits",
        "all component installs",
        "config/css/utils preserved",
        "consumer build",
        "idempotent reinstall",
        "optional theme and recipe install",
        "rollback source/config/manifest/lockfile",
      ],
    },
    null,
    2
  )
);
console.log(`CLI lifecycle passed. Evidence: ${logDir}`);
