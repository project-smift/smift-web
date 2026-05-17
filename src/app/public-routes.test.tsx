import { describe, expect, test } from "bun:test";
import { type ComponentType, createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import DemoPage from "./demo/page";
import DocsPage from "./docs/page";
import DownloadPage from "./download/page";
import EnterprisePage from "./enterprise/page";
import EvidencePage from "./evidence/page";
import Home from "./page";
import SecurityPage from "./security/page";

type RouteCase = {
  Component: ComponentType;
  expectedText: string;
  path: string;
};

const routeCases: readonly RouteCase[] = [
  { Component: Home, expectedText: "Smift", path: "/" },
  { Component: DocsPage, expectedText: "Build notes", path: "/docs" },
  {
    Component: DownloadPage,
    expectedText: "Redacted evidence",
    path: "/download",
  },
  { Component: DemoPage, expectedText: "Live demo path", path: "/demo" },
  {
    Component: EvidencePage,
    expectedText: "Public redacted evidence",
    path: "/evidence",
  },
  {
    Component: SecurityPage,
    expectedText: "Zero-trust public boundary",
    path: "/security",
  },
  {
    Component: EnterprisePage,
    expectedText: "Enterprise-ready control points",
    path: "/enterprise",
  },
] as const;

const forbiddenRoutePatterns = [
  /\/Users\//,
  /\/private\/tmp/,
  /\.env/,
  /access_token/i,
  /api_key/i,
  /session_id/i,
  /workspace_id/i,
  /sk_(live|test)_/i,
] as const;

describe("public product routes", () => {
  for (const route of routeCases) {
    test(`${route.path} renders public content only`, () => {
      const markup = renderToStaticMarkup(createElement(route.Component));

      expect(markup).toContain(route.expectedText);
      for (const pattern of forbiddenRoutePatterns) {
        expect(markup).not.toMatch(pattern);
      }
    });
  }

  test("renders create-account and login handoff links without sensitive query data", () => {
    const markup = renderToStaticMarkup(createElement(DemoPage));

    expect(markup).toContain(
      "https://app.smift.example/auth?return_to=%2Fdemo&amp;intent=create-account",
    );
    expect(markup).toContain(
      "https://app.smift.example/auth?return_to=%2Fdemo&amp;intent=login",
    );
    expect(markup).not.toContain("token=");
    expect(markup).not.toContain("email=");
    expect(markup).not.toContain("workspace");
  });

  test("renders evidence downloads only for public redacted artifacts", () => {
    const markup = renderToStaticMarkup(createElement(EvidencePage));

    expect(markup).toContain('href="/evidence/architecture-map-redacted.txt"');
    expect(markup).toContain("Architecture evidence");
    expect(markup).toContain("TXT");
    expect(markup).toContain("sha256:");
    expect(markup).toContain("private");
    expect(markup).toContain("unredacted");
    expect(markup).toContain("Unavailable");
    expect(markup).not.toContain('href="/evidence/private');
  });
});
