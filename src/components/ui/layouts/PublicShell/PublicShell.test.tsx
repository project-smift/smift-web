import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { PublicShell } from "./PublicShell";

describe("PublicShell", () => {
  test("renders brand, navigation links, CTA links, and children", () => {
    const markup = renderToStaticMarkup(
      <PublicShell
        brandName="Smift"
        navLinks={[
          { href: "#product", label: "Product" },
          { href: "#pricing", label: "Pricing" },
        ]}
        ctas={[
          { href: "/demo", label: "Book demo" },
          { href: "/docs", label: "Docs", variant: "secondary" },
        ]}
      >
        <h1>Ship trusted credentials</h1>
      </PublicShell>,
    );

    expect(markup).toContain('href="/"');
    expect(markup).toContain(">Smift</a>");
    expect(markup).toContain('aria-label="Primary navigation"');
    expect(markup).toContain('href="#product"');
    expect(markup).toContain(">Product</a>");
    expect(markup).toContain('href="#pricing"');
    expect(markup).toContain(">Pricing</a>");
    expect(markup).toContain('href="/demo"');
    expect(markup).toContain(">Book demo</a>");
    expect(markup).toContain('href="/docs"');
    expect(markup).toContain(">Docs</a>");
    expect(markup).toContain("Ship trusted credentials");
  });

  test("omits optional navigation and CTA regions when no links are provided", () => {
    const markup = renderToStaticMarkup(
      <PublicShell brandName="Smift">
        <p>Public content</p>
      </PublicShell>,
    );

    expect(markup).not.toContain("Primary navigation");
    expect(markup).toContain("Public content");
  });

  test("sets safe rel defaults for links that open in a new tab", () => {
    const markup = renderToStaticMarkup(
      <PublicShell
        brandName="Smift"
        ctas={[
          { href: "https://example.com", label: "External", target: "_blank" },
        ]}
      >
        <p>Public content</p>
      </PublicShell>,
    );

    expect(markup).toContain('target="_blank"');
    expect(markup).toContain('rel="noopener noreferrer"');
  });

  test("preserves explicit rel values for caller-controlled links", () => {
    const markup = renderToStaticMarkup(
      <PublicShell
        brandName="Smift"
        navLinks={[
          {
            href: "https://partner.example",
            label: "Partner",
            rel: "noopener",
            target: "_blank",
          },
        ]}
      >
        <p>Public content</p>
      </PublicShell>,
    );

    expect(markup).toContain('rel="noopener"');
  });
});
