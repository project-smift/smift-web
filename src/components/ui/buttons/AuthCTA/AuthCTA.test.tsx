import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { AuthCTA, buildAuthHandoffHref } from "./AuthCTA";

const ALLOWED_AUTH_BASE_URLS = ["https://auth.smift.example/start"] as const;
const ALLOWED_RETURN_PATHS = ["/", "/public/demo", "/pricing"] as const;

describe("AuthCTA", () => {
  test("builds an auth handoff URL from allowlisted values", () => {
    const href = buildAuthHandoffHref({
      allowedAuthBaseUrls: ALLOWED_AUTH_BASE_URLS,
      allowedReturnPaths: ALLOWED_RETURN_PATHS,
      authBaseUrl: "https://auth.smift.example/start",
      intent: "create-account",
      returnPath: "/public/demo",
    });

    expect(href).toBe(
      "https://auth.smift.example/start?return_to=%2Fpublic%2Fdemo&intent=create-account",
    );
  });

  test("rejects unallowlisted auth bases and return paths", () => {
    expect(
      buildAuthHandoffHref({
        allowedAuthBaseUrls: ALLOWED_AUTH_BASE_URLS,
        allowedReturnPaths: ALLOWED_RETURN_PATHS,
        authBaseUrl: "https://evil.example/start",
        returnPath: "/public/demo",
      }),
    ).toBeNull();

    expect(
      buildAuthHandoffHref({
        allowedAuthBaseUrls: ALLOWED_AUTH_BASE_URLS,
        allowedReturnPaths: ALLOWED_RETURN_PATHS,
        authBaseUrl: "https://auth.smift.example/start",
        returnPath: "/admin",
      }),
    ).toBeNull();
  });

  test("rejects sensitive auth handoff data", () => {
    expect(
      buildAuthHandoffHref({
        allowedAuthBaseUrls: ALLOWED_AUTH_BASE_URLS,
        allowedReturnPaths: ["/public/demo?email=person@example.com"],
        authBaseUrl: "https://auth.smift.example/start",
        returnPath: "/public/demo?email=person@example.com",
      }),
    ).toBeNull();

    expect(
      buildAuthHandoffHref({
        allowedAuthBaseUrls: ALLOWED_AUTH_BASE_URLS,
        allowedReturnPaths: ["/workspace/acme"],
        authBaseUrl: "https://auth.smift.example/start",
        returnPath: "/workspace/acme",
      }),
    ).toBeNull();
  });

  test("renders a disabled button when the handoff is unsafe", () => {
    const markup = renderToStaticMarkup(
      <AuthCTA
        allowedAuthBaseUrls={ALLOWED_AUTH_BASE_URLS}
        allowedReturnPaths={ALLOWED_RETURN_PATHS}
        authBaseUrl="javascript:alert(1)"
        returnPath="/public/demo"
      >
        Sign in
      </AuthCTA>,
    );

    expect(markup).toContain("<button");
    expect(markup).toContain('aria-disabled="true"');
    expect(markup).toContain("disabled");
    expect(markup).not.toContain("href=");
    expect(markup).not.toContain("javascript:");
  });

  test("adds noopener and noreferrer for blank-target auth links", () => {
    const markup = renderToStaticMarkup(
      <AuthCTA
        allowedAuthBaseUrls={ALLOWED_AUTH_BASE_URLS}
        allowedReturnPaths={ALLOWED_RETURN_PATHS}
        authBaseUrl="https://auth.smift.example/start"
        returnPath="/pricing"
        target="_blank"
      >
        Create account
      </AuthCTA>,
    );

    expect(markup).toContain('target="_blank"');
    expect(markup).toContain('rel="noopener noreferrer"');
  });
});
