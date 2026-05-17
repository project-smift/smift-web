import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { EvidenceSummary } from "./EvidenceSummary";

describe("EvidenceSummary", () => {
  test("renders evidence items with accessible list semantics", () => {
    const markup = renderToStaticMarkup(
      <EvidenceSummary
        evidence={[
          {
            id: "public-repo",
            label: "Public repository",
            summary: "Source code is available for independent review.",
            value: "Verified",
          },
          {
            id: "audit-note",
            label: "Audit note",
            summary: "Review is scoped to presentation components.",
          },
        ]}
        title="Evidence"
      />,
    );

    expect(markup).toContain("Evidence");
    expect(markup).toContain('aria-label="Evidence evidence summary"');
    expect(markup).toContain("<ul");
    expect(markup).toContain("Public repository");
    expect(markup).toContain("Source code is available");
    expect(markup).toContain("Verified");
  });

  test("renders empty copy when no evidence is supplied", () => {
    const markup = renderToStaticMarkup(
      <EvidenceSummary
        emptyMessage="No public evidence is available yet."
        evidence={[]}
        title="Evidence"
      />,
    );

    expect(markup).toContain("No public evidence is available yet.");
    expect(markup).toContain("<output");
  });
});
