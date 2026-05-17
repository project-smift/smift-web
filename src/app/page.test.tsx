import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import Home from "./page";

describe("public landing page", () => {
  test("renders the first viewport Smift story and next-section hint", () => {
    const markup = renderToStaticMarkup(<Home />);

    expect(markup).toContain("Smift");
    expect(markup).toContain("governed agentic workflows");
    expect(markup).toContain("IBM Bob hackathon challenge");
    expect(markup).toContain("Open live demo");
    expect(markup).toContain("Architecture evidence");
  });

  test("does not render starter template copy", () => {
    const markup = renderToStaticMarkup(<Home />);

    expect(markup).not.toContain("To get started");
    expect(markup).not.toContain("Deploy Now");
    expect(markup).not.toContain("Vercel");
  });

  test("renders architecture, IBM Bob, and stack evidence sections", () => {
    const markup = renderToStaticMarkup(<Home />);

    for (const service of [
      "smift-ai-core",
      "smift-openclaw",
      "smift-ibm-stack",
      "smift-proto",
      "smift-schemas",
      "smift-back",
      "smift-back-db",
      "smift-web-app",
      "smift-web",
    ]) {
      expect(markup).toContain(service);
    }

    for (const term of [
      "Bob IDE",
      "Bob Shell",
      "review mode",
      "watsonx",
      "Orchestrate",
      "Prompt Lab",
    ]) {
      expect(markup).toContain(term);
    }
  });
});
