import { createHash } from "node:crypto";
import fs from "node:fs";

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import { describe, expect, it } from "vite-plus/test";

import { Button } from "@/registry/ui/button";
import { Input } from "@/registry/ui/input";
import { Progress } from "@/registry/ui/progress";

const upstream = JSON.parse(fs.readFileSync("docs/upstream.json", "utf-8")) as {
  items: string[];
};
function exportsOf(code: string) {
  const file = ts.createSourceFile(
    "item.tsx",
    code,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );
  return file.statements
    .flatMap((statement) =>
      ts.isExportDeclaration(statement) &&
      statement.exportClause &&
      ts.isNamedExports(statement.exportClause)
        ? statement.exportClause.elements.map((e) => e.name.text)
        : []
    )
    .toSorted();
}
describe("registry contracts", () => {
  for (const name of upstream.items) {
    it(`${name} retains exact public exports and has installable source`, () => {
      const source = fs.readFileSync(`registry/ui/${name}.tsx`, "utf-8");
      const baseline = fs.readFileSync(
        `vendor/upstream/ui/${name}.tsx`,
        "utf-8"
      );
      expect(exportsOf(source)).toEqual(exportsOf(baseline));
      const item = JSON.parse(
        fs.readFileSync(`public/r/v0.2.0/base-nova/${name}.json`, "utf-8")
      );
      expect(item.files[0].target).toBe(`@ui/${name}.tsx`);
      expect(item.files[0].content).not.toMatch(
        /IconPlaceholder|@\/registry\/|\bcn-[a-z]/u
      );
      expect(item.files[0].content).toContain("MIT License");
      expect(item.meta.sha256).toBe(
        createHash("sha256").update(item.files[0].content).digest("hex")
      );
      for (const dependency of item.registryDependencies ?? []) {
        expect(dependency).toContain("/r/v0.2.0/base-nova/");
      }
      for (const dependency of item.dependencies ?? []) {
        expect(dependency).not.toContain("undefined");
      }
    });
  }
  it("button does not pull in unrelated runtimes or a theme", () => {
    const item = JSON.parse(
      fs.readFileSync("public/r/v0.2.0/base-nova/button.json", "utf-8")
    );
    expect(item.registryDependencies).toBeUndefined();
    expect(item.dependencies).toEqual([
      "@base-ui/react@1.8.0",
      "class-variance-authority@0.7.1",
      "cn@0.2.6",
    ]);
  });
  it("optional theme only sets namespaced tokens", () => {
    const css = fs.readFileSync("registry/theme.css", "utf-8");
    const declarations = [...css.matchAll(/(?<name>--[\w-]+):/gu)].map(
      (m) => m[1]
    );
    expect(declarations.length).toBe(13);
    expect(declarations.every((name) => name.startsWith("--m3e-"))).toBe(true);
  });
  it("representative primitives render server-side without browser globals", () => {
    expect(renderToStaticMarkup(createElement(Button, null, "SSR"))).toContain(
      "SSR"
    );
    expect(
      renderToStaticMarkup(
        createElement(Input, { name: "ssr", defaultValue: "initial" })
      )
    ).toContain('value="initial"');
    expect(
      renderToStaticMarkup(
        createElement(Progress, { value: 40, "aria-label": "progress" })
      )
    ).toContain('aria-valuenow="40"');
  });
});
