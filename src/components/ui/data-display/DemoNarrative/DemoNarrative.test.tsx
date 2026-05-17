import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { DemoNarrative } from "./DemoNarrative";

describe("DemoNarrative", () => {
  test("renders public narrative copy and ordered steps", () => {
    const markup = renderToStaticMarkup(
      <DemoNarrative
        eyebrow="Public demo"
        steps={[
          {
            body: "Public claims are prepared without sensitive source data.",
            evidenceLabel: "Redacted evidence",
            id: "prepare",
            title: "Prepare",
          },
          {
            body: "Reviewers can inspect the safe public artifact.",
            id: "review",
            title: "Review",
          },
        ]}
        summary="A short public walkthrough for reviewers."
        title="How Smift evidence works"
      />,
    );

    expect(markup).toContain("Public demo");
    expect(markup).toContain("How Smift evidence works");
    expect(markup).toContain("Prepare");
    expect(markup).toContain("Review");
    expect(markup).toContain("Redacted evidence");
  });

  test("escapes untrusted narrative text", () => {
    const markup = renderToStaticMarkup(
      <DemoNarrative
        steps={[
          {
            body: "<script>alert(1)</script>",
            id: "safe",
            title: "Escaped",
          },
        ]}
        summary="Rendered as text"
        title="Safe output"
      />,
    );

    expect(markup).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(markup).not.toContain("<script>alert(1)</script>");
  });
});
