import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { getSafePublicHref, PublicNav } from "./PublicNav";

describe("PublicNav", () => {
  test("renders brand and safe navigation links", () => {
    const markup = renderToStaticMarkup(
      <PublicNav
        brandLabel="Smift"
        links={[
          { href: "/public/demo", label: "Demo", current: true },
          { href: "https://docs.smift.example", label: "Docs", external: true },
        ]}
      />,
    );

    expect(markup).toContain('aria-label="Public navigation"');
    expect(markup).toContain(">Smift</a>");
    expect(markup).toContain('href="/public/demo"');
    expect(markup).toContain('aria-current="page"');
    expect(markup).toContain('target="_blank"');
    expect(markup).toContain('rel="noopener noreferrer"');
  });

  test("omits unsafe links", () => {
    const markup = renderToStaticMarkup(
      <PublicNav
        brandLabel="Smift"
        links={[
          { href: "javascript:alert(1)", label: "Unsafe" },
          { href: "/pricing", label: "Pricing" },
        ]}
      />,
    );

    expect(markup).not.toContain("javascript:");
    expect(markup).not.toContain("Unsafe");
    expect(markup).toContain("Pricing");
  });

  test("normalizes public hrefs", () => {
    expect(getSafePublicHref("/pricing?plan=team#top")).toBe(
      "/pricing?plan=team#top",
    );
    expect(getSafePublicHref("https://smift.example/public")).toBe(
      "https://smift.example/public",
    );
    expect(getSafePublicHref("http://smift.example/public")).toBeNull();
    expect(getSafePublicHref("//smift.example/public")).toBeNull();
  });
});
