import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const release = "v0.2.0/base-nova";
const origin = process.env.REGISTRY_ORIGIN || "http://127.0.0.1:5173";
const base = `${origin.replace(/\/$/u, "")}/r/${release}`;
const pkg = JSON.parse(fs.readFileSync("package.json", "utf-8"));
const upstream = JSON.parse(fs.readFileSync("docs/upstream.json", "utf-8"));
const license = fs.readFileSync("vendor/upstream/LICENSE.md", "utf-8");
const output = `public/r/${release}`;
fs.mkdirSync(output, { recursive: true });
const items = [];
function makeItem(name, file, type, target) {
  const raw = fs.readFileSync(file, "utf-8");
  const local = [
    ...raw.matchAll(/from ["']@\/registry\/ui\/(?<item>[^"']+)["']/gu),
  ].map((m) => m.groups.item);
  const external = [
    ...raw.matchAll(
      /from ["'](?<item>[^@.][^"']*|@base-ui\/react[^"']*)["']/gu
    ),
  ].map((m) =>
    m.groups.item.startsWith("@")
      ? m.groups.item.split("/").slice(0, 2).join("/")
      : m.groups.item.split("/")[0]
  );
  const dependencies = [...new Set(external)]
    .filter((n) => !["react", "react-dom"].includes(n))
    .map((n) => `${n}@${pkg.dependencies[n]}`);
  let content = raw.replaceAll("@/registry/ui/", "@/components/ui/");
  if (type !== "registry:style") {
    content = `/* Derived from shadcn/ui ${upstream.commit}.\n${license}*/\n${content}`;
  }
  const item = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name,
    type,
    title:
      name === "theme"
        ? "Optional expressive shape and motion tokens"
        : `shadcn-expressive · ${name}`,
    description:
      "Base UI + Nova API and dimensions; M3E-inspired appearance. Source-owned, no theme provider.",
    ...(dependencies.length ? { dependencies } : {}),
    ...(local.length
      ? {
          registryDependencies: [...new Set(local)].map(
            (n) => `${base}/${n}.json`
          ),
        }
      : {}),
    files: [
      {
        path: file,
        type:
          {
            "registry:block": "registry:component",
            "registry:style": "registry:file",
          }[type] ?? type,
        target,
        content,
      },
    ],
    meta: {
      version: "0.2.0",
      upstream: upstream.commit,
      base: "base",
      style: "nova",
      sha256: createHash("sha256").update(content).digest("hex"),
    },
  };
  fs.writeFileSync(
    `${output}/${name}.json`,
    `${JSON.stringify(item, null, 2)}\n`
  );
  items.push(item);
}
for (const name of upstream.items) {
  makeItem(name, `registry/ui/${name}.tsx`, "registry:ui", `@ui/${name}.tsx`);
}
for (const file of fs
  .readdirSync("registry/recipes")
  .filter((f) => f.endsWith(".tsx"))) {
  makeItem(
    path.basename(file, ".tsx"),
    `registry/recipes/${file}`,
    "registry:block",
    `@components/expressive/${file}`
  );
}
makeItem(
  "theme",
  "registry/theme.css",
  "registry:style",
  "@styles/expressive/theme.css"
);
const index = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "shadcn-expressive",
  homepage: origin,
  items,
};
fs.writeFileSync("registry.json", `${JSON.stringify(index, null, 2)}\n`);
fs.writeFileSync(
  `${output}/registry.json`,
  `${JSON.stringify(index, null, 2)}\n`
);
console.log(`Built ${items.length} items at ${base}`);
