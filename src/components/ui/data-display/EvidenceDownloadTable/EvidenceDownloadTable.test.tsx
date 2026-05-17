import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import {
  type EvidenceArtifact,
  EvidenceDownloadTable,
  getPublicRedactedDownloadHref,
} from "./EvidenceDownloadTable";

const PUBLIC_REDACTED_ARTIFACT: EvidenceArtifact = {
  checksum: "sha256:9c6b7f0d9f9f4f9b",
  description: "Safe public export",
  downloadHref: "/evidence/public-redacted.pdf",
  fileSizeLabel: "242 KB",
  fileType: "PDF",
  id: "public-redacted",
  name: "Public redacted packet",
  redactionStatus: "redacted",
  updatedAtLabel: "May 17, 2026",
  visibility: "public",
  workflowPhase: "Review findings",
};

describe("EvidenceDownloadTable", () => {
  test("shows download only for public redacted artifacts", () => {
    const markup = renderToStaticMarkup(
      <EvidenceDownloadTable
        artifacts={[
          PUBLIC_REDACTED_ARTIFACT,
          {
            ...PUBLIC_REDACTED_ARTIFACT,
            downloadHref: "/evidence/private.pdf",
            id: "private",
            name: "Private packet",
            visibility: "private",
          },
          {
            ...PUBLIC_REDACTED_ARTIFACT,
            downloadHref: "/evidence/raw.pdf",
            id: "raw",
            name: "Raw packet",
            redactionStatus: "unredacted",
          },
        ]}
      />,
    );

    expect(markup).toContain('href="/evidence/public-redacted.pdf"');
    expect(markup).toContain("Review findings");
    expect(markup).toContain("PDF");
    expect(markup).toContain("sha256:9c6b7f0d9f9f4f9b");
    expect(markup).not.toContain('href="/evidence/private.pdf"');
    expect(markup).not.toContain('href="/evidence/raw.pdf"');
    expect(markup).toContain("Unavailable");
  });

  test("rejects unsafe download URLs", () => {
    expect(
      getPublicRedactedDownloadHref({
        ...PUBLIC_REDACTED_ARTIFACT,
        downloadHref: "javascript:alert(1)",
      }),
    ).toBeNull();

    expect(
      getPublicRedactedDownloadHref({
        ...PUBLIC_REDACTED_ARTIFACT,
        downloadHref: "https://cdn.smift.example/public.pdf",
      }),
    ).toBe("https://cdn.smift.example/public.pdf");

    expect(
      getPublicRedactedDownloadHref({
        ...PUBLIC_REDACTED_ARTIFACT,
        downloadHref: "/evidence/public.pdf?token=secret",
      }),
    ).toBeNull();
  });

  test("renders an accessible empty state", () => {
    const markup = renderToStaticMarkup(
      <EvidenceDownloadTable artifacts={[]} emptyLabel="Nothing public yet." />,
    );

    expect(markup).toContain("Nothing public yet.");
    expect(markup).not.toContain("<table");
  });
});
