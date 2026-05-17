import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Home from "../../src/app/page";

const anchorPattern = /<a\b[^>]*>/g;

function getAttribute(anchor: string, name: string) {
  return anchor.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? "";
}

describe("public safe links", () => {
  test("uses only safe public link schemes", () => {
    const markup = renderToStaticMarkup(createElement(Home));
    const anchors = markup.match(anchorPattern) ?? [];

    expect(anchors.length).toBeGreaterThan(0);

    for (const anchor of anchors) {
      const href = getAttribute(anchor, "href");

      expect(href).not.toMatch(/^javascript:/i);
      expect(href).not.toMatch(/^data:/i);
      expect(href).not.toMatch(/[?&](token|email|workspace|session)=/i);
    }
  });

  test("protects external new-tab links with noopener and noreferrer", () => {
    const markup = renderToStaticMarkup(createElement(Home));
    const anchors = markup.match(anchorPattern) ?? [];

    for (const anchor of anchors) {
      if (getAttribute(anchor, "target") !== "_blank") {
        continue;
      }

      const rel = getAttribute(anchor, "rel");

      expect(rel).toContain("noopener");
      expect(rel).toContain("noreferrer");
    }
  });
});
