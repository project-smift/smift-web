import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { StackCard } from "./StackCard";

describe("StackCard", () => {
  test("renders stack details as accessible card content", () => {
    const markup = renderToStaticMarkup(
      <StackCard
        description="Privacy-preserving document verification for public claims."
        evidenceCount={4}
        href="/stack/verifier"
        name="Verifier API"
        status="Production"
        tags={["Next.js", "Bun"]}
      />,
    );

    expect(markup).toContain("Verifier API");
    expect(markup).toContain("Privacy-preserving document verification");
    expect(markup).toContain("Production");
    expect(markup).toContain("4 evidence items");
    expect(markup).toContain('aria-label="Verifier API stack details"');
    expect(markup).toContain('href="/stack/verifier"');
  });

  test("uses singular evidence copy and renders as article without a link", () => {
    const markup = renderToStaticMarkup(
      <StackCard
        description="Public transparency page rendering component."
        evidenceCount={1}
        name="Evidence UI"
      />,
    );

    expect(markup).toContain("<article");
    expect(markup).toContain("1 evidence item");
    expect(markup).not.toContain("<a ");
  });
});
