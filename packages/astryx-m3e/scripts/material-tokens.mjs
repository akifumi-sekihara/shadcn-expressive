// Reads Google's published Material token files. The generator writes the theme
// from them, and the tests compare the rendered page with them.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const root = path.join(
  path.dirname(require.resolve("@material/web/package.json")),
  "tokens/versions/latest/sass"
);

const cache = new Map();

/** Every `$name: value;` of one token file, with references left as written. */
const readTokens = (file) => {
  const cached = cache.get(file);
  if (cached) {
    return cached;
  }
  const source = readFileSync(path.join(root, `_${file}.scss`), "utf-8");
  const tokens = Object.fromEntries(
    [...source.matchAll(/^\$(?<name>[\w-]+):\s*(?<value>[^;]+);/gmu)].map(
      (match) => [match.groups.name, match.groups.value.trim()]
    )
  );
  cache.set(file, tokens);
  return tokens;
};

/** One token's final value. References to other token files are followed. */
export const materialToken = (file, name) => {
  const value = readTokens(file)[name];
  if (value === undefined) {
    throw new Error(`${file} has no token named ${name}`);
  }
  const reference = /^(?<target>[\w-]+)\.\$(?<key>[\w-]+)$/u.exec(value);
  if (reference) {
    return materialToken(reference.groups.target, reference.groups.key);
  }
  const local = /^\$(?<key>[\w-]+)$/u.exec(value);
  return local ? materialToken(file, local.groups.key) : value;
};

/** The system color role a component token points at, such as `primary`. */
export const materialColorRole = (file, name) => {
  const value = readTokens(file)[name];
  const match = /^md-sys-color\.\$(?<role>[\w-]+)$/u.exec(value ?? "");
  if (!match) {
    throw new Error(`${file} ${name} is not a system color: ${value}`);
  }
  return match.groups.role;
};

export const materialColorRoles = () =>
  Object.keys(readTokens("md-sys-color")).filter(
    (name) =>
      materialToken("md-sys-color", name).startsWith("#") &&
      name !== "surface-tint-color"
  );
