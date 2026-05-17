import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Home from "../../../src/app/page";

const root = join(import.meta.dir, "..", "..", "..");

function readProjectFile(path: string) {
  return readFileSync(join(root, path), "utf8");
}

describe("public site end to end", () => {
  test("renders the public front door without private starter copy", () => {
    const markup = renderToStaticMarkup(createElement(Home));

    expect(markup).toContain("Smift");
    expect(markup).toContain("Open live demo");
    expect(markup).toContain("Public stack roles");
    expect(markup).not.toContain("Create Next App");
  });

  test("ships a hardened standalone Next.js config", () => {
    const config = readProjectFile("next.config.ts");

    expect(config).toContain('output: "standalone"');
    expect(config).toContain("reactCompiler: true");
    expect(config).toContain("Content-Security-Policy");
    expect(config).toContain("X-Frame-Options");
  });

  test("ships a pinned non-root Bun Dockerfile", () => {
    const dockerfilePath = join(root, "Dockerfile");

    expect(existsSync(dockerfilePath)).toBe(true);

    const dockerfile = readProjectFile("Dockerfile");

    expect(dockerfile).toContain("FROM oven/bun:1.3-alpine AS deps");
    expect(dockerfile).toContain("bun install --frozen-lockfile");
    expect(dockerfile).toContain("FROM oven/bun:1.3-alpine AS runner");
    expect(dockerfile).toContain("USER nextjs");
    expect(dockerfile).toContain('CMD ["bun", "server.js"]');
    expect(dockerfile).not.toContain(":latest");
  });

  test("keeps private files out of Docker build context", () => {
    const dockerignore = readProjectFile(".dockerignore");

    for (const entry of ["node_modules", ".next", ".git", ".env*"]) {
      expect(dockerignore).toContain(entry);
    }
  });
});
