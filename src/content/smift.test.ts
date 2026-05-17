import { describe, expect, test } from "bun:test";
import {
  architectureSections,
  bobEvidenceSummary,
  publicEvidenceItems,
  serializedPublicContent,
} from "./smift";

describe("smift public content", () => {
  test("includes every public architecture service role", () => {
    const names = architectureSections.map((section) => section.name);

    expect(names).toEqual([
      "smift-ai-core",
      "smift-openclaw",
      "smift-ibm-stack",
      "smift-proto",
      "smift-schemas",
      "smift-back",
      "smift-back-db",
      "smift-web-app",
      "smift-web",
    ]);
  });

  test("documents IBM Bob and IBM stack evidence without private artifacts", () => {
    const text = JSON.stringify(bobEvidenceSummary);

    for (const term of [
      "Bob IDE",
      "Bob Shell",
      "review mode",
      "watsonx",
      "Orchestrate",
      "Prompt Lab",
    ]) {
      expect(text).toContain(term);
    }
  });

  test("keeps public content free of secret-like values and workspace paths", () => {
    expect(serializedPublicContent).not.toMatch(/\/Users\//);
    expect(serializedPublicContent).not.toMatch(/\.env/);
    expect(serializedPublicContent).not.toMatch(/sk_(live|test)_/i);
    expect(serializedPublicContent).not.toMatch(
      /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
    );
  });

  test("lists only redacted public evidence summaries", () => {
    expect(publicEvidenceItems.length).toBeGreaterThan(0);

    for (const item of publicEvidenceItems) {
      expect(item.value).toContain("Redacted");
      expect(item.summary).not.toMatch(/\/Users\//);
    }
  });
});
