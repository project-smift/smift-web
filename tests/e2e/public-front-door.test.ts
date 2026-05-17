import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { type ComponentType, createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import DemoPage from "../../src/app/demo/page";
import DocsPage from "../../src/app/docs/page";
import DownloadPage from "../../src/app/download/page";
import EnterprisePage from "../../src/app/enterprise/page";
import EvidencePage from "../../src/app/evidence/page";
import Home from "../../src/app/page";
import SecurityPage from "../../src/app/security/page";
import {
  publicEvidenceArtifacts,
  publicFrontDoorViewportWidths,
  publicRoutePaths,
  smiftLandingContent,
} from "../../src/content/smift";

const root = join(import.meta.dir, "..", "..");

const routeComponents = new Map<string, ComponentType>([
  ["/", Home],
  ["/docs", DocsPage],
  ["/download", DownloadPage],
  ["/demo", DemoPage],
  ["/evidence", EvidencePage],
  ["/security", SecurityPage],
  ["/enterprise", EnterprisePage],
]);

const forbiddenPublicOutputPatterns = [
  /\/Users\//,
  /\/private\/tmp/,
  /\.env/,
  /Bob transcript/i,
  /raw prompt/i,
  /sk_(live|test)_/i,
  /[?&](access_token|api_key|session_id|workspace_id)=/i,
] as const;

type PublicEvidenceArtifact = (typeof publicEvidenceArtifacts)[number];
type PublicEvidenceDownloadArtifact = PublicEvidenceArtifact & {
  downloadHref: string;
};

function readProjectFile(path: string) {
  return readFileSync(join(root, path), "utf8");
}

function renderRoute(route: string) {
  const Component = routeComponents.get(route);
  if (!Component) {
    throw new Error(`Missing public route test component for ${route}`);
  }

  return renderToStaticMarkup(createElement(Component));
}

function isPublicRedactedDownload(
  artifact: PublicEvidenceArtifact,
): artifact is PublicEvidenceDownloadArtifact {
  return (
    artifact.visibility === "public" &&
    artifact.redactionStatus === "redacted" &&
    "downloadHref" in artifact &&
    Boolean(artifact.downloadHref)
  );
}

describe("public product front door", () => {
  test("first viewport includes identity, product CTAs, and evidence hint", () => {
    const markup = renderRoute("/");

    for (const text of [
      smiftLandingContent.brand,
      smiftLandingContent.oneLiner,
      smiftLandingContent.challenge,
      "Open live demo",
      "Create account",
      "Log in",
      "Read docs",
      "Download evidence",
      "Architecture evidence",
    ]) {
      expect(markup).toContain(text);
    }
  });

  test("auth handoff enters the app with allowlisted return URLs only", () => {
    const markup = renderRoute("/");

    expect(markup).toContain(
      "https://app.smift.example/auth?return_to=%2Fdemo&amp;intent=create-account",
    );
    expect(markup).toContain(
      "https://app.smift.example/auth?return_to=%2Fdemo&amp;intent=login",
    );
    expect(markup).not.toMatch(/[?&](token|email|workspace|session)=/i);
  });

  test("all public routes render without private data or private API calls", () => {
    expect([...routeComponents.keys()]).toEqual([...publicRoutePaths]);

    for (const route of publicRoutePaths) {
      const markup = renderRoute(route);

      expect(markup).toContain("Smift");
      expect(markup).not.toContain("/api/");
      for (const pattern of forbiddenPublicOutputPatterns) {
        expect(markup).not.toMatch(pattern);
      }
    }
  });

  test("evidence artifacts carry required public metadata and safe downloads", () => {
    const markup = renderRoute("/evidence");

    for (const artifact of publicEvidenceArtifacts) {
      expect(artifact.name).toBeTruthy();
      expect(artifact.workflowPhase).toBeTruthy();
      expect(artifact.fileType).toBeTruthy();
      expect(artifact.checksum).toBeTruthy();
      expect(markup).toContain(artifact.name);
      expect(markup).toContain(artifact.workflowPhase);
      expect(markup).toContain(artifact.fileType);
      expect(markup).toContain(artifact.checksum);
    }

    const publicRedactedDownloads = publicEvidenceArtifacts.filter(
      isPublicRedactedDownload,
    );
    expect(publicRedactedDownloads.length).toBeGreaterThan(0);

    for (const artifact of publicRedactedDownloads) {
      expect(
        existsSync(join(root, "public", artifact.downloadHref ?? "")),
      ).toBe(true);
      expect(markup).toContain(`href="${artifact.downloadHref}"`);
    }
  });

  test("responsive layout source covers 20rem, 48rem, and 80rem checks", () => {
    expect([...publicFrontDoorViewportWidths]).toEqual([
      "20rem",
      "48rem",
      "80rem",
    ]);

    const homePage = readProjectFile("src/app/page.tsx");
    const shellStyles = readProjectFile(
      "src/components/ui/layouts/PublicShell/PublicShellStyles.module.css",
    );
    const routeFrame = readProjectFile(
      "src/app/_public/PublicProductFrame.tsx",
    );

    expect(homePage).toContain("md:grid-cols");
    expect(shellStyles).toContain("@media (min-width: 48rem)");
    expect(shellStyles).toContain("--publicShellContentWidth: 88rem");
    expect(routeFrame).toContain("max-w-[88rem]");
  });

  test("standalone build surface does not depend on sibling repositories", () => {
    const dockerfile = readProjectFile("Dockerfile");

    expect(dockerfile).not.toContain("../");
    expect(dockerfile).not.toContain("smift-back");
    expect(dockerfile).not.toContain("smift-web-app");
  });
});
