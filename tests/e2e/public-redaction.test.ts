import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Home from "../../src/app/page";
import { serializedPublicContent } from "../../src/content/smift";

const forbiddenPublicPatterns = [
  /\/Users\//,
  /\/private\/tmp/,
  /\.env/,
  /package-smift/,
  /Bob transcript/i,
  /raw prompt/i,
  /sk_(live|test)_/i,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
] as const;

describe("public artifact redaction", () => {
  test("keeps rendered public HTML free of private paths and secret-like values", () => {
    const markup = renderToStaticMarkup(createElement(Home));

    for (const pattern of forbiddenPublicPatterns) {
      expect(markup).not.toMatch(pattern);
    }
  });

  test("keeps curated public content free of private paths and secret-like values", () => {
    for (const pattern of forbiddenPublicPatterns) {
      expect(serializedPublicContent).not.toMatch(pattern);
    }
  });

  test("renders the complete judge demo sequence", () => {
    const markup = renderToStaticMarkup(createElement(Home));

    for (const step of [
      "Channel trigger",
      "Governed workflow",
      "Review findings",
      "Redacted evidence packet",
      "Approval decision",
    ]) {
      expect(markup).toContain(step);
    }
  });
});
